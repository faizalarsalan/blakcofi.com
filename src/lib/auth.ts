import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { APIError } from "better-auth/api";
import { eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import * as schema from "@/db/schema";

export function parseEnvAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS || "";
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export async function isAllowedAdminEmail(
  email?: string | null
): Promise<boolean> {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  const envAllowlist = parseEnvAdminEmails();
  if (envAllowlist.includes(normalized)) return true;

  if (!isDatabaseConfigured()) return false;
  try {
    const db = getDb();
    const rows = await db
      .select({ email: schema.adminAllowlist.email })
      .from(schema.adminAllowlist)
      .where(eq(schema.adminAllowlist.email, normalized))
      .limit(1);
    return rows.length > 0;
  } catch {
    return false;
  }
}

function createAuth() {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is required for Better Auth.");
  }

  return betterAuth({
    database: drizzleAdapter(getDb(), {
      provider: "pg",
      schema,
    }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
    trustedOrigins: [
      "https://blakcofi.com",
      "https://admin.blakcofi.com",
      "https://*.vercel.app",
      "http://localhost:3000",
      "http://admin.localhost:3000",
    ],
    emailAndPassword: {
      enabled: true,
    },
    session: {
      cookieCache: {
        enabled: true,
        maxAge: 5 * 60,
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const allowed = await isAllowedAdminEmail(user.email);
            if (!allowed) {
              throw new APIError("FORBIDDEN", {
                message:
                  "Registration is restricted to allowlisted admin emails.",
              });
            }
          },
        },
      },
    },
    plugins: [nextCookies()],
  });
}

let _auth: ReturnType<typeof createAuth> | null = null;

export function getAuth() {
  if (!_auth) {
    _auth = createAuth();
  }
  return _auth;
}
