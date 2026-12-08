import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { APIError } from "better-auth/api";
import { getDb, isDatabaseConfigured } from "@/db";
import * as schema from "@/db/schema";

function parseAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS || "";
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const allowlist = parseAllowedAdminEmails();
  if (allowlist.length === 0) return false;
  return allowlist.includes(email.trim().toLowerCase());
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
            if (!isAllowedAdminEmail(user.email)) {
              throw new APIError("FORBIDDEN", {
                message:
                  "Registration is restricted to emails in ADMIN_EMAILS.",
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
