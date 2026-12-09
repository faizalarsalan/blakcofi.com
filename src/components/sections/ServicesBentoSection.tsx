"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { useMarket } from "@/lib/market-context";
import type { SiteCreativesPayload } from "@/lib/content-service";

export function ServicesBentoSection({
  creatives,
}: {
  creatives: SiteCreativesPayload;
}) {
  const { market } = useMarket();

  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8"
    >
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="text-sm font-semibold text-[var(--accent)]">
          Products &amp; Services
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold">
          Get a Fresh Perspective on Your Most Important Touchpoints
        </h2>
        <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-[var(--text-muted)] pt-1">
          <span>Conversion-Focused Design</span>
          <span>Focused Messaging</span>
          <span>Industry-Tested UX</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 card-framed rounded-2xl bg-[var(--bg-peach)] p-7 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-block px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-ink)] text-xs font-bold">
              Build It
            </div>
            <h3 className="text-2xl font-extrabold">Shopify &amp; Web Dev</h3>
            <p className="text-sm text-[var(--text-muted)]">
              Implement your Blakcofi audit, site designs, or D2C landing pages with our engineering team—fast, responsive, and Core Web Vitals tuned.
            </p>
          </div>
          <Link
            href="/services#development"
            className="btn-offset inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--bg-surface)] text-sm font-bold"
          >
            <span>Explore Shopify &amp; Web Dev</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="lg:col-span-8 card-framed rounded-2xl bg-[var(--bg-mint)] p-7 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-block px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-ink)] text-xs font-bold tabular-nums">
              {market === "india"
                ? `${creatives.priceMiniIndia} Minis · ${creatives.priceProPageIndia} Pro`
                : `${creatives.priceMiniGlobal} Minis · ${creatives.priceProPageGlobal} Pro`}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Optimize an Existing Site
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-primary)] max-w-2xl">
              In-depth conversion analysis and redesign + development of your full funnel, single pages, or targeted friction points—from a PDP buy box to your entire store.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-ink)] p-3.5">
              <div className="font-bold">Full Audit Report</div>
              <div className="font-extrabold text-base mt-0.5 tabular-nums">
                {market === "india"
                  ? creatives.priceFullAuditIndia
                  : creatives.priceFullAuditGlobal}
              </div>
              <div className="text-[var(--text-muted)] mt-1">
                25+ page deck &amp; top 10 fixes
              </div>
            </div>
            <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-ink)] p-3.5">
              <div className="font-bold">Pro Page Redesign</div>
              <div className="font-extrabold text-base mt-0.5 tabular-nums">
                {market === "india"
                  ? creatives.priceProPageIndia
                  : creatives.priceProPageGlobal}
              </div>
              <div className="text-[var(--text-muted)] mt-1">
                Full page UX, copy &amp; cart
              </div>
            </div>
            <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-ink)] p-3.5">
              <div className="font-bold">Mini Audits</div>
              <div className="font-extrabold text-base mt-0.5 tabular-nums">
                {market === "india"
                  ? creatives.priceMiniIndia
                  : creatives.priceMiniGlobal}
              </div>
              <div className="text-[var(--text-muted)] mt-1">
                Nav, PDP, Slide Cart or Checkout
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <Link
              href="/services"
              className="btn-offset inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--bg-surface)] text-sm font-bold"
            >
              <span>Explore Conversion Reports</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <span className="text-xs font-semibold text-[var(--text-muted)]">
              Credit Mini/Essential fee if you upgrade to Pro
            </span>
          </div>
        </div>
      </div>

      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-block px-2.5 py-1 rounded-md bg-[var(--bg-peach)] border border-[var(--border-ink)] text-xs font-bold tabular-nums">
            {market === "india"
              ? creatives.priceLandingIndia
              : creatives.priceLandingGlobal}
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold">
            Design Something New
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Need a high-converting D2C landing page or full store redesign? Built to spotlight your hero products, focus your messaging, and convert paid traffic.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-medium pt-1">
            {[
              "3-week fast delivery",
              "Mobile & desktop design + development",
              "Reusable sections & copy assets",
              "Kickoff strategy session",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[var(--status-lift)] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Link
              href="/services#landing-pages"
              className="btn-offset inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold"
            >
              <span>Explore Landing Pages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 relative overflow-hidden rounded-xl bg-[var(--bg-ink)] text-[var(--text-on-dark)] p-6 space-y-3 border border-[var(--border-ink)]">
          <div className="absolute inset-0 grid grid-cols-2 opacity-30 pointer-events-none">
            <div className="relative h-full border-r border-white/15">
              <Image
                src="/case-studies/ethnic-story-hero.png"
                alt="Ethnic Story homepage hero screenshot"
                fill
                sizes="(max-width: 1024px) 50vw, 20vw"
                className="object-cover object-top"
              />
            </div>
            <div className="relative h-full">
              <Image
                src="/case-studies/ethnic-story-products.png"
                alt="Ethnic Story product section screenshot"
                fill
                sizes="(max-width: 1024px) 50vw, 20vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/75 to-black/60 pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <div className="text-xs font-semibold text-[var(--text-on-dark-muted)]">
              Featured CRO Sprint — Ethnic Story
            </div>
            <div className="text-3xl font-extrabold text-[var(--bg-mint)]">
              5x ROAS in 3 Months
            </div>
            <p className="text-xs text-[var(--text-on-dark)]/90 leading-relaxed">
              Delivered 2 conversion audits and CRO-based PDP, cart, and checkout optimizations—scaling paid efficiency to 5x ROAS.
            </p>
            <Link
              href="/work"
              className="inline-block text-xs font-bold text-[var(--accent)] underline"
            >
              View all 8 case studies
            </Link>
          </div>
        </div>
      </div>

      <div className="text-center pt-2 space-y-3">
        <p className="text-base font-semibold">
          Looking for something custom or an ongoing A/B testing sprint?
        </p>
        <Link
          href="/book"
          className="btn-offset inline-block px-5 py-2.5 rounded-xl bg-[var(--bg-surface)] text-sm font-bold"
        >
          Book a Discovery Call
        </Link>
      </div>
    </section>
  );
}
