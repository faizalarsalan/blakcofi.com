"use client";

import React, { useEffect, useState } from "react";
import { Upload, Trash2, Eye, EyeOff, Download } from "lucide-react";
import { CASE_STUDY_SLOTS } from "@/content/case-studies";

interface CaseStudyItem {
  id: number;
  slug: string;
  brandLabel: string;
  category: string;
  market: "India" | "Global";
  headline: string;
  scope: string;
  summary: string;
  metricHighlight: string;
  coverImageUrl: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  published: boolean;
}

export default function AdminCaseStudiesPage() {
  const [items, setItems] = useState<CaseStudyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [importingDefaults, setImportingDefaults] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    slug: "",
    brandLabel: "",
    category: "D2C Apparel",
    market: "India" as "India" | "Global",
    headline: "",
    scope: "Full Conversion Audit",
    summary: "",
    metricHighlight: "",
    coverImageUrl: "",
    beforeImageUrl: "",
    afterImageUrl: "",
  });

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/case-studies");
      const data = await res.json();
      setItems(data.caseStudies || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleUpload = async (
    field: "coverImageUrl" | "beforeImageUrl" | "afterImageUrl",
    file: File | undefined
  ) => {
    if (!file) return;
    setUploadingField(field);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
        return;
      }
      setForm((prev) => ({ ...prev, [field]: data.url }));
    } finally {
      setUploadingField(null);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    const res = await fetch("/api/admin/case-studies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Could not create case study.");
      return;
    }
    setMessage("Case study published to blakcofi.com!");
    setForm({
      slug: "",
      brandLabel: "",
      category: "D2C Apparel",
      market: "India",
      headline: "",
      scope: "Full Conversion Audit",
      summary: "",
      metricHighlight: "",
      coverImageUrl: "",
      beforeImageUrl: "",
      afterImageUrl: "",
    });
    loadItems();
  };

  const togglePublish = async (item: CaseStudyItem) => {
    const res = await fetch("/api/admin/case-studies", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, published: !item.published }),
    });
    const data = await res.json();
    if (data.caseStudy) {
      setItems((prev) =>
        prev.map((c) => (c.id === item.id ? data.caseStudy : c))
      );
    }
  };

  const deleteItem = async (id: number) => {
    await fetch(`/api/admin/case-studies?id=${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((c) => c.id !== id));
  };

  const handleImportDefaults = async () => {
    setImportingDefaults(true);
    setError("");
    setMessage("");
    try {
      for (let i = 0; i < CASE_STUDY_SLOTS.length; i++) {
        const slot = CASE_STUDY_SLOTS[i];
        await fetch("/api/admin/case-studies", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug: slot.slug,
            brandLabel: slot.brandLabel,
            category: slot.category,
            market: slot.market,
            headline: slot.headline,
            scope: slot.scope,
            summary: slot.summary,
            metricHighlight: slot.metricHighlight,
            coverImageUrl: "",
            beforeImageUrl: "",
            afterImageUrl: "",
            sortOrder: i,
            published: true,
          }),
        });
      }
      await loadItems();
      setMessage("Imported all 8 portfolio case studies (Brand Bear + Ethnic Story).");
    } catch {
      setError("Failed to import default portfolio case studies.");
    } finally {
      setImportingDefaults(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold">Case Studies &amp; Creatives</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Upload Bear → Blakcofi covers and Before/After images to Vercel Blob and publish live.
        </p>
      </div>

      {/* Create Form */}
      <form
        onSubmit={handleCreate}
        className="card-framed rounded-2xl bg-[var(--bg-surface)] p-6 space-y-4"
      >
        <h2 className="text-base font-extrabold">Add New Case Study</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-bold mb-1">Slug (kebab-case)</label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) =>
                setForm({
                  ...form,
                  slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
                })
              }
              placeholder="urban-roast-india"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Brand / Portfolio Label</label>
            <input
              type="text"
              required
              value={form.brandLabel}
              onChange={(e) => setForm({ ...form, brandLabel: e.target.value })}
              placeholder="Client Brand Name"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Market</label>
            <select
              value={form.market}
              onChange={(e) =>
                setForm({
                  ...form,
                  market: e.target.value === "India" ? "India" : "Global",
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            >
              <option value="India">India</option>
              <option value="Global">Global</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-bold mb-1">Category</label>
            <input
              type="text"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Scope</label>
            <input
              type="text"
              required
              value={form.scope}
              onChange={(e) => setForm({ ...form, scope: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Metric Badge (Optional)</label>
            <input
              type="text"
              value={form.metricHighlight}
              onChange={(e) =>
                setForm({ ...form, metricHighlight: e.target.value })
              }
              placeholder="e.g. +24% Checkout Lift"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
        </div>

        <div className="text-xs space-y-3">
          <div>
            <label className="block font-bold mb-1">Outcome Headline</label>
            <input
              type="text"
              required
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              placeholder="Mobile PDP & Slide-Cart Overhaul"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Summary</label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Concise summary of friction points solved..."
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)]"
            />
          </div>
        </div>

        {/* Blob Image Uploaders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {(
            [
              { key: "coverImageUrl", label: "Cover Creative" },
              { key: "beforeImageUrl", label: "Before Screenshot" },
              { key: "afterImageUrl", label: "After Redesign" },
            ] as const
          ).map((slot) => (
            <div
              key={slot.key}
              className="p-3 rounded-xl border border-dashed border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-2"
            >
              <div className="font-bold">{slot.label}</div>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-ink)] font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {uploadingField === slot.key ? "Uploading..." : "Upload Image"}
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  className="hidden"
                  onChange={(e) => handleUpload(slot.key, e.target.files?.[0])}
                />
              </label>
              {form[slot.key] && (
                <div className="truncate text-[var(--status-lift)] font-semibold">
                  Uploaded ✓
                </div>
              )}
            </div>
          ))}
        </div>

        {error && (
          <p className="text-xs font-semibold text-[var(--accent)]" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="text-xs font-semibold text-[var(--status-lift)]">
            {message}
          </p>
        )}

        <button
          type="submit"
          className="btn-offset px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold"
        >
          Save &amp; Publish Case Study
        </button>
      </form>

      {/* Existing List */}
      <div className="space-y-3">
        <h2 className="text-base font-extrabold">Database Case Studies</h2>
        {loading ? (
          <p className="text-xs text-[var(--text-muted)]">Loading...</p>
        ) : items.length === 0 ? (
          <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              No custom case studies saved in Postgres yet — the live site is currently displaying all 8 built-in Brand Bear + Ethnic Story case studies. Import them here to customize or attach cover images.
            </p>
            <button
              type="button"
              onClick={handleImportDefaults}
              disabled={importingDefaults}
              className="btn-offset inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-mint)] text-[var(--text-primary)] text-xs font-bold shrink-0 disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {importingDefaults ? "Importing..." : "Import 8 Portfolio Case Studies"}
              </span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="card-framed rounded-2xl bg-[var(--bg-surface)] p-4 flex flex-col justify-between gap-3 text-xs"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-bold">
                    <span>
                      {item.brandLabel} · {item.market}
                    </span>
                    <span
                      className={
                        item.published
                          ? "text-[var(--status-lift)]"
                          : "text-[var(--text-muted)]"
                      }
                    >
                      {item.published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold">{item.headline}</div>
                  <p className="text-[var(--text-muted)]">{item.summary}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => togglePublish(item)}
                    className="inline-flex items-center gap-1 font-bold hover:text-[var(--accent)]"
                  >
                    {item.published ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Unpublish</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Publish</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteItem(item.id)}
                    aria-label={`Delete ${item.headline}`}
                    className="p-1.5 rounded hover:text-[var(--accent)]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
