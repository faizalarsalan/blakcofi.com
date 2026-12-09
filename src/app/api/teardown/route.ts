import { NextRequest, NextResponse, after } from "next/server";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { leads } from "@/db/schema";
import { sendLeadAlert } from "@/lib/notify";

const TeardownRequestSchema = z.object({
  url: z
    .string()
    .trim()
    .min(4, "Please enter your website URL.")
    .max(300, "URL is too long.")
    .transform((val) => (/^https?:\/\//i.test(val) ? val : `https://${val}`))
    .refine((val) => {
      try {
        const parsed = new URL(val);
        return (
          (parsed.protocol === "https:" || parsed.protocol === "http:") &&
          parsed.hostname.includes(".")
        );
      } catch {
        return false;
      }
    }, "Please enter a valid website domain (e.g. yourbrand.com)."),
  email: z.string().trim().email("Please enter a valid work email.").max(200),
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
  market: z.enum(["global", "india"]).default("global"),
  notes: z.string().trim().max(500).optional().default(""),
  companyWebsite: z.string().max(0).optional(),
});

const rateMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body: unknown = await req.json();
    const parsed = TeardownRequestSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue =
        parsed.error.issues[0]?.message || "Invalid submission details.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    if (parsed.data.companyWebsite && parsed.data.companyWebsite.length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (isDatabaseConfigured()) {
      await ensureSchema();
      const db = getDb();
      await db.insert(leads).values({
        source: "free-teardown",
        email: parsed.data.email,
        phone: parsed.data.phone,
        websiteUrl: parsed.data.url,
        market: parsed.data.market,
        notes: parsed.data.notes,
        status: "new",
      });
    }

    after(() =>
      sendLeadAlert({
        source: "free-teardown",
        email: parsed.data.email,
        phone: parsed.data.phone,
        websiteUrl: parsed.data.url,
        market: parsed.data.market,
        notes: parsed.data.notes,
      })
    );

    return NextResponse.json({
      ok: true,
      message:
        "Teardown request received. Your free redesigned section will be prepared for " +
        parsed.data.url +
        ".",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now." },
      { status: 400 }
    );
  }
}
