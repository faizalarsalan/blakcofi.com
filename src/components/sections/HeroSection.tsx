"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useMarket } from "@/lib/market-context";
import type { SiteCreativesPayload } from "@/lib/content-service";

export function HeroSection({ creatives }: { creatives: SiteCreativesPayload }) {
  const { market } = useMarket();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline, 1 Sentence, 2 CTAs */}
        <div className="lg:col-span-6 space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.07] text-[var(--text-primary)]">
            {creatives.heroHeadline}
          </h1>

          <p className="text-lg text-[var(--text-muted)] max-w-xl">
            {market === "india"
              ? creatives.heroSubheadlineIndia
              : creatives.heroSubheadlineGlobal}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/free-teardown"
              className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-mint)] text-[var(--text-primary)] text-base font-bold inline-flex items-center gap-2"
            >
              <span>{creatives.heroPrimaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/#services"
              className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-base font-bold"
            >
              {creatives.heroSecondaryCta}
            </Link>
          </div>

          <p className="text-sm text-[var(--text-muted)]">
            100% Free section teardown available · No credit card required · Async design, dev + Loom delivery
          </p>
        </div>

        {/* Right Column: Live Client Conversion Proof */}
        <div className="lg:col-span-6 relative pb-10 sm:pb-12">
          <div className="card-framed rounded-2xl bg-[var(--bg-surface)] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3 text-xs sm:text-sm">
              <span className="font-bold">Ethnic Story — Live Storefront</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] font-bold text-xs">
                5x ROAS in 3 Months
              </span>
            </div>

            <div className="grid grid-cols-2 border-b border-[var(--border-subtle)]">
              <div className="relative aspect-[4/3] border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <Image
                  src="/case-studies/ethnic-story-hero.png"
                  alt="Ethnic Story optimized homepage hero"
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-[4/3] bg-[var(--bg-canvas)]">
                <Image
                  src="/case-studies/ethnic-story-pdp.png"
                  alt="Ethnic Story optimized product detail page"
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="text-[var(--text-muted)]">
                {market === "india"
                  ? "2 CRO Audits + PDP, Size Finder & Cart AOV"
                  : "Full Homepage, PDP & Checkout Optimization"}
              </span>
              <Link href="/pages/fashion" className="text-[var(--accent)] font-bold underline">
                See the redesign
              </Link>
            </div>
          </div>

          <aside
            aria-label="Featured conversion result"
            className="card-framed rounded-2xl bg-[var(--bg-surface)] p-4 sm:max-w-xs sm:ml-auto sm:-mt-8 relative z-10 space-y-1"
          >
            <div className="text-xs font-extrabold text-[var(--accent)]">
              Verified Portfolio Proof
            </div>
            <p className="text-xs font-semibold text-[var(--text-primary)] leading-snug">
              3.7% CVR on Predator Perfume &amp; 5x ROAS on Ethnic Story across India &amp; Global D2C builds.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
