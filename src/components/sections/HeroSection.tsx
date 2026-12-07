"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useMarket } from "@/lib/market-context";

export function HeroSection() {
  const { market } = useMarket();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline, 1 Sentence, 2 CTAs */}
        <div className="lg:col-span-6 space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.07] text-[var(--text-primary)]">
            A Sharp Perspective on Your D2C Customer Journey
          </h1>

          <p className="text-lg text-[var(--text-muted)] max-w-xl">
            {market === "india"
              ? "Conversion-optimized design and UX for fast-growing Indian D2C & global brands who want higher revenue without sacrificing brand quality."
              : "Conversion-optimized design and UX for fast-growing DTC brands worldwide who want higher performance without sacrificing brand quality."}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/free-teardown"
              className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-mint)] text-[var(--text-primary)] text-base font-bold inline-flex items-center gap-2"
            >
              <span>Get a Free Section Redesign</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/#services"
              className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-base font-bold"
            >
              Explore Our Products
            </Link>
          </div>

          <p className="text-sm text-[var(--text-muted)]">
            100% Free section teardown available · No credit card required · Async Figma + Loom delivery
          </p>
        </div>

        {/* Right Column: Live Audit Wireframe Specimen (Matches Oddit Hero Composition) */}
        <div className="lg:col-span-6">
          <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 text-sm">
              <span className="font-bold">Blakcofi PDP Conversion Audit</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] font-semibold text-xs">
                After Redesign
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              {/* Product Media Frame */}
              <div className="sm:col-span-5 rounded-xl bg-[var(--bg-peach)] border border-[var(--border-subtle)] p-4 flex flex-col justify-between min-h-48">
                <div className="text-xs font-semibold text-[var(--accent)]">
                  Visual Proof Stack
                </div>
                <div className="my-auto py-4 text-center space-y-1">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--bg-ink)] text-[var(--text-on-dark)] flex items-center justify-center font-extrabold text-xl">
                    b.
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Hero Pack · Mobile 1st
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="h-2 rounded bg-[var(--border-ink)]" />
                  <div className="h-2 rounded bg-[var(--border-subtle)]" />
                  <div className="h-2 rounded bg-[var(--border-subtle)]" />
                </div>
              </div>

              {/* Optimized Buy Box Frame */}
              <div className="sm:col-span-7 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[var(--status-lift)]">
                    Clear Benefit Above Fold
                  </div>
                  <div className="text-lg font-extrabold leading-snug">
                    Daily Focus Starter Kit
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    Single-sentence value proposition + scannable pack selector replaces 4 lines of buried copy.
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-[var(--text-primary)]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-lift)] shrink-0" aria-hidden="true" />
                    <span>
                      {market === "india"
                        ? "UPI, Cards & COD trust clarity before checkout"
                        : "Shipping ETA & guarantee surfaced next to price"}
                    </span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-lift)] shrink-0" aria-hidden="true" />
                    <span>Zero competing buttons around primary CTA</span>
                  </li>
                </ul>

                <div className="pt-1">
                  <div className="w-full py-2.5 px-4 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] text-center text-sm font-bold">
                    {market === "india" ? "Add to Bag — ₹1,499" : "Add to Bag — $48"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
