import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { asc, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { requireAdminApi } from "@/lib/admin-guard";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { caseStudies } from "@/db/schema";

const CaseStudyCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase kebab-case."),
  brandLabel: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(80),
  market: z.enum(["India", "Global"]),
  headline: z.string().trim().min(3).max(200),
  scope: z.string().trim().min(2).max(140),
  summary: z.string().trim().min(3).max(600),
  metricHighlight: z.string().trim().max(80).optional().default(""),
  coverImageUrl: z.string().trim().max(500).optional().default(""),
  beforeImageUrl: z.string().trim().max(500).optional().default(""),
  afterImageUrl: z.string().trim().max(500).optional().default(""),
  published: z.boolean().optional().default(true),
  sortOrder: z.number().int().optional().default(0),
});

const CaseStudyPatchSchema = z.object({
  id: z.number().int().positive(),
  published: z.boolean().optional(),
  brandLabel: z.string().trim().min(1).max(120).optional(),
  headline: z.string().trim().min(3).max(200).optional(),
  metricHighlight: z.string().trim().max(80).optional(),
  coverImageUrl: z.string().trim().max(500).optional(),
  beforeImageUrl: z.string().trim().max(500).optional(),
  afterImageUrl: z.string().trim().max(500).optional(),
});

export async function GET() {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ caseStudies: [], dbConfigured: false });
  }
  await ensureSchema();
  const db = getDb();
  const rows = await db
    .select()
    .from(caseStudies)
    .orderBy(asc(caseStudies.sortOrder), desc(caseStudies.createdAt));
  return NextResponse.json({ caseStudies: rows, dbConfigured: true });
}

export async function POST(req: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body: unknown = await req.json();
  const parsed = CaseStudyCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid case study." },
      { status: 400 }
    );
  }
  await ensureSchema();
  const db = getDb();
  const [created] = await db
    .insert(caseStudies)
    .values(parsed.data)
    .returning();
  revalidateTag("site-content");
  return NextResponse.json({ caseStudy: created });
}

export async function PATCH(req: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body: unknown = await req.json();
  const parsed = CaseStudyPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update." }, { status: 400 });
  }
  await ensureSchema();
  const db = getDb();
  const { id, ...fields } = parsed.data;
  const [updated] = await db
    .update(caseStudies)
    .set(fields)
    .where(eq(caseStudies.id, id))
    .returning();
  revalidateTag("site-content");
  return NextResponse.json({ caseStudy: updated });
}

export async function DELETE(req: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const idParam = Number(req.nextUrl.searchParams.get("id"));
  if (!Number.isInteger(idParam) || idParam <= 0) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }
  await ensureSchema();
  const db = getDb();
  await db.delete(caseStudies).where(eq(caseStudies.id, idParam));
  revalidateTag("site-content");
  return NextResponse.json({ ok: true });
}
