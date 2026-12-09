"use client";

import React, { useEffect, useState } from "react";
import { Trash2, RefreshCw } from "lucide-react";

interface LeadItem {
  id: number;
  source: string;
  email: string;
  phone: string;
  websiteUrl: string;
  market: string;
  notes: string;
  status: string;
  internalNotes: string;
  createdAt: string;
}

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "in_review", label: "In Review" },
  { value: "teardown_sent", label: "Teardown Sent" },
  { value: "won", label: "Won" },
  { value: "archived", label: "Archived" },
];

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [savingId, setSavingId] = useState<number | null>(null);

  const loadLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/leads");
      const data = await res.json();
      setLeads(data.leads || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const updateLead = async (
    id: number,
    patch: { status?: string; internalNotes?: string }
  ) => {
    setSavingId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      const data = await res.json();
      if (data.lead) {
        setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
      }
    } finally {
      setSavingId(null);
    }
  };

  const deleteLead = async (id: number) => {
    await fetch(`/api/admin/leads?id=${id}`, { method: "DELETE" });
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const filtered = leads.filter((l) => {
    if (statusFilter !== "all" && l.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      l.email.toLowerCase().includes(q) ||
      (l.phone || "").toLowerCase().includes(q) ||
      l.websiteUrl.toLowerCase().includes(q) ||
      l.notes.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Leads Inbox</h1>
          <p className="text-xs text-[var(--text-muted)]">
            Every Free Section Redesign and chat message stored in Neon Postgres.
          </p>
        </div>
        <button
          type="button"
          onClick={loadLeads}
          className="btn-offset inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] text-xs font-bold"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
              statusFilter === "all"
                ? "bg-[var(--bg-ink)] text-[var(--text-on-dark)] border-[var(--border-ink)]"
                : "bg-[var(--bg-surface)] border-[var(--border-subtle)]"
            }`}
          >
            All ({leads.length})
          </button>
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setStatusFilter(opt.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                statusFilter === opt.value
                  ? "bg-[var(--bg-ink)] text-[var(--text-on-dark)] border-[var(--border-ink)]"
                  : "bg-[var(--bg-surface)] border-[var(--border-subtle)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search email or domain..."
          className="px-3.5 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)] text-xs w-full sm:w-64"
        />
      </div>

      {loading ? (
        <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          Loading leads...
        </div>
      ) : filtered.length === 0 ? (
        <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          No matching leads found.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-sm">{lead.email}</span>
                    {lead.phone && (
                      <a
                        href={`tel:${lead.phone}`}
                        className="px-2 py-0.5 rounded bg-[var(--bg-mint)] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--status-lift)]"
                      >
                        {lead.phone}
                      </a>
                    )}
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-peach)] border border-[var(--border-subtle)] text-[11px] font-bold">
                      {lead.source}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[11px] font-semibold">
                      {lead.market}
                    </span>
                  </div>
                  {lead.websiteUrl && (
                    <a
                      href={lead.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[var(--accent)] underline block"
                    >
                      {lead.websiteUrl}
                    </a>
                  )}
                  {lead.notes && (
                    <p className="text-xs text-[var(--text-primary)] pt-1">
                      {lead.notes}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={lead.status}
                    disabled={savingId === lead.id}
                    onChange={(e) => updateLead(lead.id, { status: e.target.value })}
                    aria-label={`Lead status for ${lead.email}`}
                    className="px-2.5 py-1.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs font-bold"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => deleteLead(lead.id)}
                    aria-label={`Delete lead ${lead.email}`}
                    className="p-2 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <input
                  type="text"
                  defaultValue={lead.internalNotes}
                  onBlur={(e) => {
                    if (e.target.value !== lead.internalNotes) {
                      updateLead(lead.id, { internalNotes: e.target.value });
                    }
                  }}
                  placeholder="Add internal team notes (saves automatically on blur)..."
                  className="flex-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs"
                />
                <span className="text-[11px] text-[var(--text-muted)] self-center shrink-0">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
