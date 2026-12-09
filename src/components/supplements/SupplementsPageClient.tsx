"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, X, ZoomIn, Sparkles } from "lucide-react";
import { PORTFOLIO_CLIENT_NAMES } from "@/content/case-studies";
import { FEATURE_MARQUEE_ITEMS } from "@/lib/site-data";

interface SupplementTab {
  id: string;
  label: string;
  headline: string;
  subheadline: string;
  whyItMatters: string;
  beforeItems: string[];
  afterItems: string[];
  footerLeft: string;
  footerRight: string;
  screenshots: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

const SUPPLEMENT_TABS: SupplementTab[] = [
  {
    id: "supreem",
    label: "Supreem Superfoods",
    headline: "Prove the science before asking for the sale.",
    subheadline:
      "Turned an 80% PDP bounce rate into +25% above-target month-3 revenue and an 18% subscription rate.",
    whyItMatters:
      "Health buyers do not buy on impulse—they buy on proof. Surfacing ingredient science, clinical trust cues, and a cart subscription upsell turns first-time skeptics into recurring subscribers.",
    beforeItems: [
      "80% of visitors bounced off the product page with zero proof architecture.",
      "No ingredient science or scroll-depth trust signals to justify daily use.",
    ],
    afterItems: [
      "Science-backed ingredient storytelling & benefit hierarchy above the fold.",
      "Cart subscription upsell driving 18% recurring subscription rate.",
      "Month-3 revenue came in 25% above launch projections.",
    ],
    footerLeft: "SUPREEM SUPERFOODS",
    footerRight: "+25% REVENUE · 18% SUB RATE",
    screenshots: [
      {
        src: "/case-studies/supreem-superfoods-hero.png",
        alt: "Supreem Superfoods live storefront hero",
        caption: "Supreem Superfoods — Science-Backed Storefront",
      },
    ],
  },
  {
    id: "bitamin",
    label: "Bitamin Naturals",
    headline: "Sell quality & lab proof—not a lower price.",
    subheadline:
      "Lifted a 0.8% CVR supplement store to +25% AOV and +33% repeat purchase rate.",
    whyItMatters:
      "Without visible lab certifications and sourcing transparency, shoppers compare supplements against cheap marketplace knockoffs on price alone.",
    beforeItems: [
      "0.8% CVR because shoppers couldn't tell clean formulations apart from ₹199 alternatives.",
      "No lab certificates, sourcing education, or routine bundle merchandising.",
    ],
    afterItems: [
      "Lab certification displays & traceable ingredient sourcing on every PDP.",
      "PDP bundle recommendation engine lifting AOV by +25%.",
      "Repeat purchase rate climbed +33% from educated, high-trust buyers.",
    ],
    footerLeft: "BITAMIN NATURALS",
    footerRight: "+25% AOV · +33% REPEAT RATE",
    screenshots: [
      {
        src: "/case-studies/bitamin-naturals-hero.png",
        alt: "Bitamin Naturals live storefront hero",
        caption: "Bitamin Naturals — Lab-Certified Wellness Store",
      },
    ],
  },
];

const SUPPLEMENT_AUDIT_PILLARS = [
  {
    title: "Ingredient & lab certification proof.",
    detail:
      "Are third-party lab tests, clean formulation badges, and traceable sourcing visible before shoppers hit Add to Cart?",
  },
  {
    title: "Subscription clarity & retention.",
    detail:
      "Can buyers compare one-time vs. subscribe-and-save pricing, delivery cadence, and easy pause/cancel terms at a glance?",
  },
  {
    title: "Routine bundles & AOV.",
    detail:
      "Does your PDP and slide cart offer complementary 2-pack or 3-month routine bundles instead of single-bottle orders?",
  },
  {
    title: "Mobile readability & compliance.",
    detail:
      "Are dosage instructions, nutrition facts, and FSSAI/regulatory badges scannable on mobile without dense walls of text?",
  },
];

export function SupplementsPageClient() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const currentTab = SUPPLEMENT_TABS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SUPPLEMENT_TABS.length) % SUPPLEMENT_TABS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SUPPLEMENT_TABS.length);
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-block -rotate-2 px-3.5 py-1 rounded-full bg-[var(--bg-sky)] border border-[var(--border-ink)] text-xs font-bold text-[var(--accent)]">
              Blakcofi For Supplements
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.07] text-[var(--text-primary)] min-w-0">
              Turn skeptical health browsers into loyal subscribers.
            </h1>

            <p className="text-lg text-[var(--text-muted)] max-w-xl">
              We audit wellness &amp; nutrition D2C brands and build trust-first product pages, lab-proof sections, and bundle flows—like +25% revenue for Supreem Superfoods and +25% AOV for Bitamin Naturals.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/free-teardown"
                className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-mint)] text-[var(--text-primary)] text-base font-bold inline-flex items-center gap-2"
              >
                <span>Get a free section redesign</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href="#supplements-audit"
                className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-base font-bold"
              >
                See the redesigns
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative pb-10 sm:pb-12">
            <button
              type="button"
              onClick={() =>
                setZoomedImage({
                  src: "/case-studies/supreem-superfoods-hero.png",
                  alt: "Supreem Superfoods live storefront hero",
                  caption: "Supreem Superfoods — CRO-First Health Storefront",
                })
              }
              className="group block w-full text-left relative rounded-2xl border border-[var(--border-ink)] overflow-hidden bg-[var(--bg-surface)] aspect-[16/10]"
            >
              <Image
                src="/case-studies/supreem-superfoods-hero.png"
                alt="Supreem Superfoods live storefront hero"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-surface)]/95 border border-[var(--border-ink)] text-xs font-bold">
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Live Store</span>
              </span>
            </button>

            <aside
              aria-label="Client conversion outcome"
              className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 sm:max-w-sm sm:ml-auto sm:-mt-14 relative z-10 space-y-2"
            >
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-xs font-bold">
                +25% Revenue · 18% Sub Rate
              </div>
              <p className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
                “Science-backed storytelling, clear lab proof, and cart subscription upsells cut PDP bounce rates and beat month-3 launch revenue targets by 25%.”
              </p>
              <div className="text-xs font-bold text-[var(--accent)]">
                Supreem Superfoods &amp; Bitamin Naturals
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Brand Proof Band */}
      <section className="bg-[var(--bg-sky)] border-y border-[var(--border-ink)] py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-center text-xs font-bold text-[var(--text-muted)]">
            Some of the D2C &amp; wellness brands we’ve worked with
          </p>
          <div className="overflow-hidden">
            <div className="marquee-track items-center gap-10">
              {[...PORTFOLIO_CLIENT_NAMES, ...PORTFOLIO_CLIENT_NAMES].map(
                (brand, idx) => (
                  <span
                    key={`${brand}-${idx}`}
                    className="text-base sm:text-lg font-extrabold tracking-tight text-[var(--accent)] whitespace-nowrap"
                  >
                    {brand}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Conversion Report */}
      <section
        id="supplements-audit"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-bold text-[var(--accent)]">
            Walking through the work
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold min-w-0">
            Supplements &amp; wellness, before and after.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            See how we build proof-first health storefronts that lift AOV, conversion rate, and recurring subscriptions.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-extrabold">Health &amp; Wellness CRO</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-xs font-bold">
              Verified Outcomes
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Supplements Case Studies"
            className="flex flex-wrap items-center gap-2"
          >
            {SUPPLEMENT_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  activeIndex === idx
                    ? "bg-[var(--bg-mint)] text-[var(--text-primary)] border-[var(--border-ink)]"
                    : "bg-[var(--bg-canvas)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:border-[var(--border-ink)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card-framed rounded-3xl bg-[var(--bg-sky)] overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold min-w-0">
                    {currentTab.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-muted)]">
                    {currentTab.subheadline}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-ink)] p-4 space-y-1">
                  <div className="text-xs font-extrabold text-[var(--accent)]">
                    Why it matters
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    {currentTab.whyItMatters}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-extrabold text-[var(--accent)]">
                    Before Audit
                  </div>
                  {currentTab.beforeItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-[var(--bg-peach)] border border-[var(--border-ink)] px-3.5 py-2.5 text-xs font-semibold"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] flex items-center justify-center shrink-0">
                        <X className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-extrabold text-[var(--status-lift)]">
                    After Blakcofi CRO
                  </div>
                  {currentTab.afterItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-[var(--bg-mint)] border border-[var(--border-ink)] px-3.5 py-2.5 text-xs font-semibold"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[var(--status-lift)] text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                {currentTab.screenshots.map((shot) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setZoomedImage(shot)}
                    className="group block w-full text-left rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-surface)] overflow-hidden"
                  >
                    <div className="relative aspect-[16/10] bg-[var(--bg-canvas)]">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-bold">
                      <span>{shot.caption}</span>
                      <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Inspect full screen</span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 sm:px-8 py-3.5 bg-[var(--bg-surface)] border-t border-[var(--border-ink)] flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span>{currentTab.footerLeft}</span>
            <span className="text-[var(--accent)]">{currentTab.footerRight}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous supplement case study"
            className="btn-offset w-11 h-11 rounded-full bg-[var(--bg-mint)] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="text-xs font-bold text-[var(--text-muted)]">
            {activeIndex + 1} / {SUPPLEMENT_TABS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next supplement case study"
            className="btn-offset w-11 h-11 rounded-full bg-[var(--bg-mint)] flex items-center justify-center"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 4. What We Audit */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold min-w-0">
            What we audit on supplement &amp; nutrition stores
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            We pinpoint every trust, compliance, and subscription friction point across your storefront.
          </p>
        </div>

        <div className="card-framed rounded-3xl bg-[var(--bg-surface)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-b lg:border-b-0 lg:border-r border-[var(--border-ink)]">
              <div className="relative min-h-60 border-b sm:border-b-0 sm:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <Image
                  src="/case-studies/supreem-superfoods-hero.png"
                  alt="Supreem Superfoods storefront"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover object-top"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] border border-[var(--border-ink)] text-[11px] font-bold">
                  Supreem · +25% Rev
                </span>
              </div>
              <div className="relative min-h-60 bg-[var(--bg-canvas)]">
                <Image
                  src="/case-studies/bitamin-naturals-hero.png"
                  alt="Bitamin Naturals storefront"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover object-top"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[var(--bg-sky)] border border-[var(--border-ink)] text-[11px] font-bold">
                  Bitamin · +25% AOV
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent)]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Supplement CRO Breakdown</span>
                </div>
                <div className="space-y-4">
                  {SUPPLEMENT_AUDIT_PILLARS.map((pillar) => (
                    <div key={pillar.title} className="space-y-1">
                      <h3 className="text-sm font-extrabold">{pillar.title}</h3>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
                <Link href="/services" className="text-[var(--accent)] underline">
                  Compare Blakcofi conversion audits
                </Link>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-ink)] text-[var(--text-on-dark)]">
                  blakcofi. PRO
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mid-Page CTA */}
      <section className="bg-[var(--bg-sky)] border-y border-[var(--border-ink)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold min-w-0">
              See how we’d transform your supplement store.
            </h2>
            <p className="text-base text-[var(--text-muted)]">
              Send us a page from your store. We’ll redesign one section for free and show you what we changed and why.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/free-teardown"
              className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-mint)] text-[var(--text-primary)] text-sm font-bold inline-flex items-center gap-2"
            >
              <span>Get a Free Section Redesign</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/book"
              className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-bold"
            >
              Book a Call
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Marquee */}
      <section className="bg-[var(--bg-peach)] border-b border-[var(--border-ink)] py-4 overflow-hidden">
        <div className="marquee-track items-center gap-8 text-xs font-extrabold text-[var(--text-primary)]">
          {[...FEATURE_MARQUEE_ITEMS, ...FEATURE_MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-2 whitespace-nowrap">
                <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{item}</span>
              </span>
            )
          )}
        </div>
      </section>

      {zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.caption}
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 bg-black/80 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card-framed rounded-2xl bg-[var(--bg-surface)] max-w-5xl w-full overflow-hidden"
          >
            <div className="px-5 py-3 border-b border-[var(--border-ink)] flex items-center justify-between text-sm font-bold">
              <span>{zoomedImage.caption}</span>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded-full border border-[var(--border-ink)] flex items-center justify-center hover:bg-[var(--bg-canvas)]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/10] bg-[var(--bg-canvas)]">
              <Image
                src={zoomedImage.src}
                alt={zoomedImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
