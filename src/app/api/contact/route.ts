import { NextRequest, NextResponse, after } from "next/server";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { leads } from "@/db/schema";
import { sendLeadAlert } from "@/lib/notify";

const ContactSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .refine(
      (val) => val === "" || /^[+\d\s()-]{6,30}$/.test(val),
      "Please enter a valid phone or WhatsApp number."
    )
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(3, "Please enter a short note.")
    .max(1000, "Message is too long."),
  website: z.string().max(0).optional(),
});

const rateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 5) return true;
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please wait a minute." },
        { status: 429 }
      );
    }

    const body: unknown = await req.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (isDatabaseConfigured()) {
      await ensureSchema();
      const db = getDb();
      await db.insert(leads).values({
        source: "human-chat",
        email: parsed.data.email,
        phone: parsed.data.phone,
        websiteUrl: "",
        market: "global",
        notes: parsed.data.message,
        status: "new",
      });
    }

    after(() =>
      sendLeadAlert({
        source: "human-chat",
        email: parsed.data.email,
        phone: parsed.data.phone,
        market: "global",
        notes: parsed.data.message,
      })
    );

    return NextResponse.json({
      ok: true,
      message: "Message sent! A real human from Blakcofi will reply shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send message right now." },
      { status: 400 }
    );
  }
}
