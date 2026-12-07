"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { PublicCaseStudy } from "@/lib/content-service";

export function WorkGalleryClient({
  caseStudies,
}: {
  caseStudies: PublicCaseStudy[];
}) {
  const [filter, setFilter] = useState<"All" | "India" | "Global">("All");

  const filtered = caseStudies.filter((c) =>
    filter === "All" ? true : c.market === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Case Studies &amp; Rebranded Work
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            Bear → Blakcofi conversion teardowns and store redesigns across India and global markets.
          </p>
        </div>

        <div className="flex gap-2">
          {(["All", "India", "Global"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-full text-xs font-bold border ${
                filter === tab
                  ? "bg-[var(--bg-ink)] text-[var(--text-on-dark)] border-[var(--border-ink)]"
                  : "bg-[var(--bg-surface)] border-[var(--border-subtle)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <article
            key={item.slug}
            className="card-framed rounded-2xl bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold">
                <span>{item.category}</span>
                <span className="text-[var(--accent)]">{item.market}</span>
              </div>

              {item.coverImageUrl ? (
                <div className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] h-44 overflow-hidden">
                  <Image
                    src={item.coverImageUrl}
                    alt={item.headline}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)] h-40 flex flex-col items-center justify-center p-4 text-center">
                  <div className="text-sm font-bold">{item.brandLabel}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">
                    Manage creatives in{" "}
                    <code className="font-mono">admin.blakcofi.com</code>
                  </div>
                </div>
              )}

              {item.metricHighlight && (
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-xs font-bold">
                  {item.metricHighlight}
                </div>
              )}

              <h2 className="text-xl font-extrabold">{item.headline}</h2>
              <p className="text-sm text-[var(--text-muted)]">{item.summary}</p>
            </div>
            <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold">
              <span>{item.scope}</span>
              <Link href="/free-teardown" className="text-[var(--accent)] underline">
                Request Similar Audit
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
