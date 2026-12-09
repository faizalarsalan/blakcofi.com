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
          <h1 className="text-3xl sm:text-5xl font-extrabold min-w-0">
            Case Studies &amp; Past Work
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            Verified conversion teardowns, custom Shopify builds, and CRO sprints across India and global markets.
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
            className="card-framed rounded-2xl bg-[var(--bg-surface)] overflow-hidden flex flex-col justify-between"
          >
            <div>
              {item.coverImageUrl ? (
                <div className="relative h-52 bg-[var(--bg-ink)] border-b border-[var(--border-subtle)] overflow-hidden">
                  {item.secondaryImageUrl ? (
                    <div className="grid grid-cols-2 h-full">
                      <div className="relative h-full border-r border-white/15">
                        <Image
                          src={item.coverImageUrl}
                          alt={`${item.brandLabel} homepage hero`}
                          fill
                          sizes="(max-width: 768px) 50vw, 17vw"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="relative h-full">
                        <Image
                          src={item.secondaryImageUrl}
                          alt={`${item.brandLabel} product section`}
                          fill
                          sizes="(max-width: 768px) 50vw, 17vw"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={item.coverImageUrl}
                      alt={item.headline}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] text-[11px] font-bold">
                      {item.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-[11px] font-bold">
                      {item.metricHighlight || item.status}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-[var(--bg-ink)] text-[var(--text-on-dark)] px-6 py-5 border-b border-[var(--border-ink)] flex items-end justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs text-[var(--text-on-dark-muted)]">
                      {item.category}
                    </div>
                    <div className="text-lg font-extrabold truncate">
                      {item.brandLabel}
                    </div>
                    {(item.metricHighlight || item.status) && (
                      <div className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-xs font-bold">
                        {item.metricHighlight || item.status}
                      </div>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-5xl font-extrabold leading-none text-[var(--accent)] select-none shrink-0"
                  >
                    {item.monogram}
                  </span>
                </div>
              )}

              <div className="p-6 space-y-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[var(--text-muted)]">{item.brandLabel}</span>
                  <span className="text-[var(--accent)]">{item.market}</span>
                </div>

                <h2 className="text-xl font-extrabold leading-snug min-w-0">
                  {item.headline}
                </h2>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs font-semibold">
              <span className="truncate">{item.scope}</span>
              <Link
                href={item.slug === "ethnic-story-roas-cro" ? "/pages/fashion" : "/free-teardown"}
                className="text-[var(--accent)] underline shrink-0"
              >
                {item.slug === "ethnic-story-roas-cro"
                  ? "View Fashion CRO Report"
                  : "Request Similar Audit"}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
