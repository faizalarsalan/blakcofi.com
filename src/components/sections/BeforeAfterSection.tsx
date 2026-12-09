"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowLeftRight } from "lucide-react";
import { BEFORE_AFTER_SLIDES } from "@/lib/site-data";

export function BeforeAfterSection() {
  const [index, setIndex] = useState(0);
  const [mobileView, setMobileView] = useState<"both" | "before" | "after">("both");

  const slide = BEFORE_AFTER_SLIDES[index];
  const prev = () =>
    setIndex((i) => (i - 1 + BEFORE_AFTER_SLIDES.length) % BEFORE_AFTER_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % BEFORE_AFTER_SLIDES.length);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold">
          Conversion-Optimized Design &amp; UX for Brands That Move Fast.
        </h2>
        <p className="text-base sm:text-lg text-[var(--text-muted)]">
          Senior designers and CRO strategists turning leaky D2C touchpoints into high-trust buying experiences—at a fraction of traditional agency retainers.
        </p>
      </div>

      {/* Oddit-Matched 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Callouts */}
        <div className="lg:col-span-3 space-y-3">
          <div className="card-framed rounded-xl bg-[var(--bg-surface)] p-4">
            <div className="font-bold text-sm">Best-Practice UX &amp; Navigation</div>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Clear hierarchy so shoppers find the right product in seconds.
            </p>
          </div>
          <div className="text-center font-extrabold text-lg text-[var(--accent)]">&amp;</div>
          <div className="card-framed rounded-xl bg-[var(--bg-surface)] p-4">
            <div className="font-bold text-sm">Conversion-Optimized Pages</div>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Every hero, PDP buy box, and cart drawer engineered to convert.
            </p>
          </div>
        </div>

        {/* Center Interactive Before / After Carousel */}
        <div className="lg:col-span-6">
          <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div>
                <div className="font-bold text-sm">{slide.title}</div>
                <div className="text-xs text-[var(--text-muted)]">
                  {slide.pageType} · {slide.marketFocus}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setMobileView((v) =>
                    v === "both" ? "after" : v === "after" ? "before" : "both"
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs font-semibold"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  View:{" "}
                  {mobileView === "both"
                    ? "Side-by-Side"
                    : mobileView === "after"
                    ? "After Only"
                    : "Before Only"}
                </span>
              </button>
            </div>

            <div
              className={`grid gap-3 ${
                mobileView === "both" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {mobileView !== "after" && (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                    <span>Before Blakcofi</span>
                    <span>High Friction</span>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-2 text-xs">
                    <div className="text-[var(--text-muted)] truncate">
                      {slide.beforeLayout.header}
                    </div>
                    <p className="text-[var(--text-muted)]">
                      {slide.beforeLayout.primaryText}
                    </p>
                    <div className="py-1.5 px-3 rounded border border-[var(--border-subtle)] text-center text-[var(--text-muted)]">
                      {slide.beforeLayout.ctaLabel}
                    </div>
                  </div>
                  <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                    {slide.beforeIssues.map((issue) => (
                      <li key={issue}>• {issue}</li>
                    ))}
                  </ul>
                </div>
              )}

              {mobileView !== "before" && (
                <div className="rounded-xl border-2 border-[var(--status-lift)] bg-[var(--bg-mint)]/45 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--status-lift)]">
                    <span>After Blakcofi</span>
                    <span>Conversion Ready</span>
                  </div>
                  {slide.afterImageUrl ? (
                    <div className="relative h-32 rounded-lg overflow-hidden border border-[var(--border-ink)] bg-[var(--bg-surface)]">
                      <Image
                        src={slide.afterImageUrl}
                        alt={`${slide.title} redesigned storefront example`}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-ink)] p-3 space-y-2 text-xs">
                      <div className="font-semibold text-[var(--text-primary)] truncate">
                        {slide.afterLayout.header}
                      </div>
                      <p className="text-[var(--text-primary)]">
                        {slide.afterLayout.primaryText}
                      </p>
                      <div className="py-1.5 px-3 rounded bg-[var(--accent)] text-[var(--accent-contrast)] font-bold text-center">
                        {slide.afterLayout.ctaLabel}
                      </div>
                    </div>
                  )}
                  <ul className="space-y-1 text-xs text-[var(--text-primary)]">
                    {slide.afterFixes.map((fix) => (
                      <li key={fix}>✓ {fix}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous before and after example"
                className="p-2 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] hover:bg-[var(--bg-canvas)]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                {index + 1} / {BEFORE_AFTER_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next before and after example"
                className="p-2 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] hover:bg-[var(--bg-canvas)]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Callouts */}
        <div className="lg:col-span-3 space-y-3">
          <div className="card-framed rounded-xl bg-[var(--bg-surface)] p-4">
            <div className="font-bold text-sm">Credible, Brand-First Design</div>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Clean typography and hierarchy that build trust without spammy popups.
            </p>
          </div>
          <div className="text-center font-extrabold text-lg text-[var(--accent)]">&amp;</div>
          <div className="card-framed rounded-xl bg-[var(--bg-surface)] p-4">
            <div className="font-bold text-sm">Research-Backed Rationales</div>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Every visual change explained alongside actionable A/B test hypotheses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
