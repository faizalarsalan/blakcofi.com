import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { requireAdminApi } from "@/lib/admin-guard";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { leads } from "@/db/schema";

const UpdateLeadSchema = z.object({
  id: z.number().int().positive(),
  status: z
    .enum(["new", "in_review", "teardown_sent", "won", "archived"])
    .optional(),
  internalNotes: z.string().max(2000).optional(),
});

export async function GET() {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ leads: [], dbConfigured: false });
  }
  await ensureSchema();
  const db = getDb();
  const rows = await db.select().from(leads).orderBy(desc(leads.createdAt));
  return NextResponse.json({ leads: rows, dbConfigured: true });
}

export async function PATCH(req: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body: unknown = await req.json();
  const parsed = UpdateLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid lead update." }, { status: 400 });
  }

  await ensureSchema();
  const db = getDb();
  const updates: Partial<{ status: string; internalNotes: string }> = {};
  if (parsed.data.status !== undefined) updates.status = parsed.data.status;
  if (parsed.data.internalNotes !== undefined) {
    updates.internalNotes = parsed.data.internalNotes;
  }

  const [updated] = await db
    .update(leads)
    .set(updates)
    .where(eq(leads.id, parsed.data.id))
    .returning();

  return NextResponse.json({ lead: updated });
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
  await db.delete(leads).where(eq(leads.id, idParam));
  return NextResponse.json({ ok: true });
}
