import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { requireAdminPage } from "@/lib/admin-guard";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { caseStudies, leads } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const session = await requireAdminPage();

  let totalLeads = 0;
  let newLeads = 0;
  let publishedCases = 0;
  let recentLeads: Array<{
    id: number;
    source: string;
    email: string;
    phone: string;
    websiteUrl: string;
    market: string;
    status: string;
  }> = [];

  if (isDatabaseConfigured()) {
    await ensureSchema();
    const db = getDb();
    const [allLeads, pubCases] = await Promise.all([
      db.select().from(leads).orderBy(desc(leads.createdAt)),
      db.select().from(caseStudies).where(eq(caseStudies.published, true)),
    ]);
    totalLeads = allLeads.length;
    newLeads = allLeads.filter((l) => l.status === "new").length;
    publishedCases = pubCases.length;
    recentLeads = allLeads.slice(0, 5);
  }

  const blobReady = Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
  const dbReady = isDatabaseConfigured();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Welcome back, {session.user.name || session.user.email}
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            Manage Blakcofi leads, Bear → Blakcofi case studies, and live website creatives.
          </p>
        </div>
        <div className="flex gap-2.5 text-xs font-bold">
          <Link
            href="/admin/leads"
            className="btn-offset px-4 py-2 rounded-xl bg-[var(--bg-surface)]"
          >
            Open Leads Inbox
          </Link>
          <Link
            href="/admin/creatives"
            className="btn-offset px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)]"
          >
            Edit Live Creatives
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 space-y-1">
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            Total Leads Collected
          </div>
          <div className="text-3xl font-extrabold tabular-nums">{totalLeads}</div>
        </div>
        <div className="card-framed rounded-2xl bg-[var(--bg-mint)] p-5 space-y-1">
          <div className="text-xs font-semibold text-[var(--status-lift)]">
            New Unreviewed Leads
          </div>
          <div className="text-3xl font-extrabold tabular-nums">{newLeads}</div>
        </div>
        <div className="card-framed rounded-2xl bg-[var(--bg-peach)] p-5 space-y-1">
          <div className="text-xs font-semibold text-[var(--text-muted)]">
            Published Case Studies
          </div>
          <div className="text-3xl font-extrabold tabular-nums">{publishedCases}</div>
        </div>
      </div>

      {/* Infrastructure Health */}
      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 space-y-3">
        <h2 className="text-base font-extrabold">Backend &amp; Storage Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-between">
            <span className="font-bold">Neon Postgres (DATABASE_URL)</span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-bold ${
                dbReady
                  ? "bg-[var(--bg-mint)] text-[var(--status-lift)]"
                  : "bg-[var(--bg-peach)] text-[var(--accent)]"
              }`}
            >
              {dbReady ? "Connected" : "Missing Env Var"}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] flex items-center justify-between">
            <span className="font-bold">Vercel Blob (BLOB_READ_WRITE_TOKEN)</span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-bold ${
                blobReady
                  ? "bg-[var(--bg-mint)] text-[var(--status-lift)]"
                  : "bg-[var(--bg-peach)] text-[var(--accent)]"
              }`}
            >
              {blobReady ? "Connected" : "Attach Blob Store"}
            </span>
          </div>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold">Latest Leads</h2>
          <Link href="/admin/leads" className="text-xs font-bold text-[var(--accent)] underline">
            View all
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">
            No leads captured yet. Submissions from Free Section Redesign and the chat widget appear here automatically.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Phone</th>
                  <th className="py-2 pr-4">Website</th>
                  <th className="py-2 pr-4">Source</th>
                  <th className="py-2 pr-4">Market</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {recentLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="py-2.5 pr-4 font-semibold">{lead.email}</td>
                    <td className="py-2.5 pr-4 text-[var(--text-muted)]">
                      {lead.phone || "—"}
                    </td>
                    <td className="py-2.5 pr-4 text-[var(--text-muted)]">
                      {lead.websiteUrl || "—"}
                    </td>
                    <td className="py-2.5 pr-4">{lead.source}</td>
                    <td className="py-2.5 pr-4">{lead.market}</td>
                    <td className="py-2.5 font-bold text-[var(--accent)]">
                      {lead.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
