import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export function getDatabaseUrl(): string {
  return (
    process.env.DATABASE_URL?.trim() ||
    process.env.STORAGE_DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.STORAGE_POSTGRES_URL?.trim() ||
    process.env.STORAGE_URL?.trim() ||
    ""
  );
}

function createDb() {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error("DATABASE_URL environment variable is not configured.");
  }
  const sql = neon(url);
  return drizzle(sql, { schema });
}

let _db: ReturnType<typeof createDb> | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}

/** Lazy DB getter — safe during Next.js static build when env vars may not exist. */
export function getDb() {
  if (!_db) {
    _db = createDb();
  }
  return _db;
}
