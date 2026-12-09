import { NextRequest, NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { requireAdminApi } from "@/lib/admin-guard";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { adminAllowlist, user as userTable } from "@/db/schema";
import { getAuth, parseEnvAdminEmails } from "@/lib/auth";

const CreateAdminUserSchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(100),
  email: z.string().trim().email("Please enter a valid email.").max(200),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128),
});

export async function GET() {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ users: [], envAdmins: [] });
  }

  await ensureSchema();
  const db = getDb();
  const rows = await db
    .select({
      id: userTable.id,
      name: userTable.name,
      email: userTable.email,
      createdAt: userTable.createdAt,
    })
    .from(userTable)
    .orderBy(desc(userTable.createdAt));

  return NextResponse.json({
    users: rows,
    envAdmins: parseEnvAdminEmails(),
    currentUserEmail: session.user.email,
  });
}

export async function POST(req: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured." },
      { status: 503 }
    );
  }

  const body: unknown = await req.json();
  const parsed = CreateAdminUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input." },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.toLowerCase();

  await ensureSchema();
  const db = getDb();

  // Check if user already exists
  const existing = await db
    .select({ id: userTable.id })
    .from(userTable)
    .where(eq(userTable.email, normalizedEmail))
    .limit(1);

  if (existing.length > 0) {
    return NextResponse.json(
      { error: "An admin account with this email already exists." },
      { status: 409 }
    );
  }

  // Allowlist first, then create hashed Better Auth credential server-side
  await db
    .insert(adminAllowlist)
    .values({
      email: normalizedEmail,
      addedBy: session.user.email,
    })
    .onConflictDoNothing();

  try {
    const created = await getAuth().api.signUpEmail({
      body: {
        name: parsed.data.name,
        email: normalizedEmail,
        password: parsed.data.password,
      },
    });

    return NextResponse.json({
      ok: true,
      user: {
        id: created.user.id,
        name: created.user.name,
        email: created.user.email,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Could not create admin user.",
      },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await requireAdminApi();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const email = req.nextUrl.searchParams.get("email")?.trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: "Missing email" }, { status: 400 });
  }

  if (email === session.user.email.toLowerCase()) {
    return NextResponse.json(
      { error: "You cannot remove your own active admin account." },
      { status: 400 }
    );
  }

  if (parseEnvAdminEmails().includes(email)) {
    return NextResponse.json(
      { error: "Root ADMIN_EMAILS owners must be removed in Vercel Env Vars." },
      { status: 400 }
    );
  }

  await ensureSchema();
  const db = getDb();
  await db.delete(adminAllowlist).where(eq(adminAllowlist.email, email));
  await db.delete(userTable).where(eq(userTable.email, email));

  return NextResponse.json({ ok: true });
}
