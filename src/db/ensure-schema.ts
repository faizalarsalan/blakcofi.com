import { neon } from "@neondatabase/serverless";
import { getDatabaseUrl } from "@/db";

let schemaInitPromise: Promise<void> | null = null;

/**
 * Idempotent schema bootstrapper so Neon tables (app + Better Auth)
 * exist automatically on first cold start after provisioning.
 */
export async function ensureSchema(): Promise<void> {
  const url = getDatabaseUrl();
  if (!url) return;

  if (!schemaInitPromise) {
    schemaInitPromise = (async () => {
      const sql = neon(url);

      // App tables
      await sql`
        CREATE TABLE IF NOT EXISTS "leads" (
          "id" SERIAL PRIMARY KEY,
          "source" TEXT NOT NULL,
          "email" TEXT NOT NULL,
          "phone" TEXT NOT NULL DEFAULT '',
          "website_url" TEXT NOT NULL DEFAULT '',
          "market" TEXT NOT NULL DEFAULT 'global',
          "notes" TEXT NOT NULL DEFAULT '',
          "status" TEXT NOT NULL DEFAULT 'new',
          "internal_notes" TEXT NOT NULL DEFAULT '',
          "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        ALTER TABLE "leads"
        ADD COLUMN IF NOT EXISTS "phone" TEXT NOT NULL DEFAULT '';
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS "case_studies" (
          "id" SERIAL PRIMARY KEY,
          "slug" TEXT NOT NULL UNIQUE,
          "brand_label" TEXT NOT NULL,
          "category" TEXT NOT NULL,
          "market" TEXT NOT NULL DEFAULT 'Global',
          "headline" TEXT NOT NULL,
          "scope" TEXT NOT NULL,
          "summary" TEXT NOT NULL,
          "metric_highlight" TEXT NOT NULL DEFAULT '',
          "cover_image_url" TEXT NOT NULL DEFAULT '',
          "before_image_url" TEXT NOT NULL DEFAULT '',
          "after_image_url" TEXT NOT NULL DEFAULT '',
          "published" BOOLEAN NOT NULL DEFAULT TRUE,
          "sort_order" INTEGER NOT NULL DEFAULT 0,
          "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS "site_creatives" (
          "key" TEXT PRIMARY KEY,
          "data" JSONB NOT NULL,
          "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS "admin_allowlist" (
          "email" TEXT PRIMARY KEY,
          "added_by" TEXT NOT NULL DEFAULT '',
          "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      // Better Auth core tables
      await sql`
        CREATE TABLE IF NOT EXISTS "user" (
          "id" TEXT PRIMARY KEY,
          "name" TEXT NOT NULL,
          "email" TEXT NOT NULL UNIQUE,
          "emailVerified" BOOLEAN NOT NULL DEFAULT FALSE,
          "image" TEXT,
          "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS "session" (
          "id" TEXT PRIMARY KEY,
          "expiresAt" TIMESTAMPTZ NOT NULL,
          "token" TEXT NOT NULL UNIQUE,
          "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          "ipAddress" TEXT,
          "userAgent" TEXT,
          "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS "account" (
          "id" TEXT PRIMARY KEY,
          "accountId" TEXT NOT NULL,
          "providerId" TEXT NOT NULL,
          "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
          "accessToken" TEXT,
          "refreshToken" TEXT,
          "idToken" TEXT,
          "accessTokenExpiresAt" TIMESTAMPTZ,
          "refreshTokenExpiresAt" TIMESTAMPTZ,
          "scope" TEXT,
          "password" TEXT,
          "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS "verification" (
          "id" TEXT PRIMARY KEY,
          "identifier" TEXT NOT NULL,
          "value" TEXT NOT NULL,
          "expiresAt" TIMESTAMPTZ NOT NULL,
          "createdAt" TIMESTAMPTZ DEFAULT NOW(),
          "updatedAt" TIMESTAMPTZ DEFAULT NOW()
        );
      `;
    })().catch((err) => {
      schemaInitPromise = null;
      throw err;
    });
  }

  return schemaInitPromise;
}
