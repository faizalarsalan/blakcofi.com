import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth";
import { ensureSchema } from "@/db/ensure-schema";
import { isDatabaseConfigured } from "@/db";

export async function GET(req: Request) {
  if (!isDatabaseConfigured()) {
    return Response.json(
      { error: "Database not configured yet." },
      { status: 503 }
    );
  }
  await ensureSchema();
  return toNextJsHandler(getAuth()).GET(req);
}

export async function POST(req: Request) {
  if (!isDatabaseConfigured()) {
    return Response.json(
      { error: "Database not configured yet." },
      { status: 503 }
    );
  }
  await ensureSchema();
  return toNextJsHandler(getAuth()).POST(req);
}
