"use client";

import React, { useEffect, useState } from "react";
import { Save, CheckCircle2 } from "lucide-react";
import type { SiteCreativesPayload } from "@/lib/content-service";

export default function AdminCreativesPage() {
  const [form, setForm] = useState<SiteCreativesPayload | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/creatives")
      .then((r) => r.json())
      .then((d) => setForm(d.creatives))
      .catch(() => setError("Could not load creatives."));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const res = await fetch("/api/admin/creatives", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update creatives.");
        return;
      }
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return <p className="text-sm text-[var(--text-muted)]">Loading site creatives...</p>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold">Live Site Creatives</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Edit headlines, announcement bar, and India/Global pricing—publishes straight to blakcofi.com without redeploying.
        </p>
      </div>

      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-6 space-y-4 text-xs">
        <h2 className="text-sm font-extrabold">Announcement Bar &amp; Hero Copy</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold mb-1">Announcement Text</label>
            <input
              type="text"
              required
              value={form.announcementText}
              onChange={(e) =>
                setForm({ ...form, announcementText: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Announcement Link Label</label>
            <input
              type="text"
              required
              value={form.announcementCta}
              onChange={(e) =>
                setForm({ ...form, announcementCta: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold mb-1">Hero Headline (H1)</label>
          <input
            type="text"
            required
            value={form.heroHeadline}
            onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
          />
        </div>

        <div>
          <label className="block font-bold mb-1">Hero Subheadline (Global)</label>
          <textarea
            rows={2}
            required
            value={form.heroSubheadlineGlobal}
            onChange={(e) =>
              setForm({ ...form, heroSubheadlineGlobal: e.target.value })
            }
            className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
          />
        </div>

        <div>
          <label className="block font-bold mb-1">Hero Subheadline (India)</label>
          <textarea
            rows={2}
            required
            value={form.heroSubheadlineIndia}
            onChange={(e) =>
              setForm({ ...form, heroSubheadlineIndia: e.target.value })
            }
            className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold mb-1">Primary CTA Button</label>
            <input
              type="text"
              required
              value={form.heroPrimaryCta}
              onChange={(e) =>
                setForm({ ...form, heroPrimaryCta: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Secondary CTA Button</label>
            <input
              type="text"
              required
              value={form.heroSecondaryCta}
              onChange={(e) =>
                setForm({ ...form, heroSecondaryCta: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
        </div>
      </div>

      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-6 space-y-4 text-xs">
        <h2 className="text-sm font-extrabold">Global ($ USD) &amp; India (₹ INR) Pricing</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold mb-1">Full Audit (Global)</label>
            <input
              type="text"
              value={form.priceFullAuditGlobal}
              onChange={(e) =>
                setForm({ ...form, priceFullAuditGlobal: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Full Audit (India)</label>
            <input
              type="text"
              value={form.priceFullAuditIndia}
              onChange={(e) =>
                setForm({ ...form, priceFullAuditIndia: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Pro Page Redesign (Global)</label>
            <input
              type="text"
              value={form.priceProPageGlobal}
              onChange={(e) =>
                setForm({ ...form, priceProPageGlobal: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Pro Page Redesign (India)</label>
            <input
              type="text"
              value={form.priceProPageIndia}
              onChange={(e) =>
                setForm({ ...form, priceProPageIndia: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Mini Audits (Global)</label>
            <input
              type="text"
              value={form.priceMiniGlobal}
              onChange={(e) =>
                setForm({ ...form, priceMiniGlobal: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Mini Audits (India)</label>
            <input
              type="text"
              value={form.priceMiniIndia}
              onChange={(e) =>
                setForm({ ...form, priceMiniIndia: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Landing Page (Global)</label>
            <input
              type="text"
              value={form.priceLandingGlobal}
              onChange={(e) =>
                setForm({ ...form, priceLandingGlobal: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Landing Page (India)</label>
            <input
              type="text"
              value={form.priceLandingIndia}
              onChange={(e) =>
                setForm({ ...form, priceLandingIndia: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
        </div>
      </div>

      {error && (
        <p className="text-xs font-semibold text-[var(--accent)]" role="alert">
          {error}
        </p>
      )}
      {saved && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--status-lift)]">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>Saved and published live to blakcofi.com!</span>
        </div>
      )}

      <button
        type="submit"
        disabled={saving}
        className="btn-offset inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold disabled:opacity-60"
      >
        <Save className="w-4 h-4" aria-hidden="true" />
        <span>{saving ? "Publishing..." : "Save & Publish Live"}</span>
      </button>
    </form>
  );
}
