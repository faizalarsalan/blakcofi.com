import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ensureSchema } from "@/db/ensure-schema";
import { isDatabaseConfigured } from "@/db";
import { getAuth, isAllowedAdminEmail } from "@/lib/auth";

export async function getAdminSession() {
  if (!isDatabaseConfigured()) return null;
  await ensureSchema();
  const session = await getAuth().api.getSession({
    headers: await headers(),
  });
  if (!session) return null;
  const allowed = await isAllowedAdminEmail(session.user.email);
  if (!allowed) {
    return null;
  }
  return session;
}

export async function requireAdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function requireAdminApi() {
  const session = await getAdminSession();
  if (!session) {
    return null;
  }
  return session;
}
