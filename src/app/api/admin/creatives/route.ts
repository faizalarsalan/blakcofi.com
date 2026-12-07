import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/admin-guard";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { siteCreatives } from "@/db/schema";
import { DEFAULT_CREATIVES, getLiveCreatives } from "@/lib/content-service";

const CreativesSchema = z.object({
  announcementText: z.string().trim().min(3).max(200),
  announcementCta: z.string().trim().min(2).max(80),
  heroHeadline: z.string().trim().min(4).max(160),
  heroSubheadlineGlobal: z.string().trim().min(10).max(320),
  heroSubheadlineIndia: z.string().trim().min(10).max(320),
  heroPrimaryCta: z.string().trim().min(2).max(80),
  heroSecondaryCta: z.string().trim().min(2).max(80),
  priceFullAuditGlobal: z.string().trim().min(1).max(40),
  priceFullAuditIndia: z.string().trim().min(1).max(40),
  priceProPageGlobal: z.string().trim().min(1).max(40),
  priceProPageIndia: z.string().trim().min(1).max(40),
  priceMiniGlobal: z.string().trim().min(1).max(40),
  priceMiniIndia: z.string().trim().min(1).max(40),
  priceLandingGlobal: z.string().trim().min(1).max(40),
  priceLandingIndia: z.string().trim().min(1).max(40),
});

export async function GET() {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const creatives = await getLiveCreatives();
  return NextResponse.json({
    creatives: creatives ?? DEFAULT_CREATIVES,
    dbConfigured: isDatabaseConfigured(),
  });
}

export async function PUT(req: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    );
  }
  const body: unknown = await req.json();
  const parsed = CreativesSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid creatives payload." },
      { status: 400 }
    );
  }

  await ensureSchema();
  const db = getDb();
  await db
    .insert(siteCreatives)
    .values({
      key: "homepage",
      data: parsed.data,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: siteCreatives.key,
      set: {
        data: parsed.data,
        updatedAt: new Date(),
      },
    });

  revalidateTag("site-content");
  return NextResponse.json({ ok: true, creatives: parsed.data });
}
