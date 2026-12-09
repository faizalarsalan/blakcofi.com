"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  ZoomIn,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_CLIENT_NAMES } from "@/content/case-studies";
import { FEATURE_MARQUEE_ITEMS } from "@/lib/site-data";

interface ReportTab {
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

const REPORT_TABS: ReportTab[] = [
  {
    id: "homepage",
    label: "Homepage",
    headline: "Make it easier to trust and shop.",
    subheadline:
      "Give shoppers a clear brand story, clean single navigation, and shoppable social proof on the first scroll.",
    whyItMatters:
      "Removing duplicate desktop menus, fixing announcement & USP alignment, and surfacing New Arrivals + customer testimonials turns cold ad clicks into confident shoppers.",
    beforeItems: [
      "Announcement bar & USP strip were unoptimized on mobile and desktop.",
      "Two duplicate menus appeared on desktop and hero banners were cropped.",
      "No shoppable Instagram feed or verified customer testimonials on homepage.",
    ],
    afterItems: [
      "Full-width header, unified single navigation, and scannable USP bar.",
      "Full-bleed editorial hero banner + curated New Arrivals product grid.",
      "Shoppable IG lookbook feed & verified customer testimonial proof.",
    ],
    footerLeft: "HOMEPAGE",
    footerRight: "GIVE SHOPPERS A CLEAR NEXT STEP",
    screenshots: [
      {
        src: "/case-studies/ethnic-story-hero.png",
        alt: "Ethnic Story optimized homepage hero section",
        caption: "Homepage Hero & Navigation",
      },
      {
        src: "/case-studies/ethnic-story-products.png",
        alt: "Ethnic Story homepage New Arrivals product section",
        caption: "Homepage Product Showcase",
      },
    ],
  },
  {
    id: "collection",
    label: "Collection Page",
    headline: "Make browsing collections effortless.",
    subheadline:
      "Surface clean collection headers, Model/Product view toggles, and verified review ratings right on product cards.",
    whyItMatters:
      "Fashion shoppers compare silhouettes and fabric drape before clicking. Showing Model vs. Product views alongside star ratings and INR pricing cuts bounce rates.",
    beforeItems: [
      "Category menu buried key collections and slowed product discovery.",
      "Collection cards lacked scannable ratings, review counts, and view toggles.",
    ],
    afterItems: [
      "Dedicated collection banner with Model / Product toggle & sort controls.",
      "Crisp 2-column cards displaying star ratings, review counts & INR pricing.",
      "Sticky header keeps search, wishlist/account, and cart one tap away.",
    ],
    footerLeft: "COLLECTION PAGE",
    footerRight: "SPEED UP PRODUCT DISCOVERY",
    screenshots: [
      {
        src: "/case-studies/ethnic-story-collection.png",
        alt: "Ethnic Story Dresses & Gowns collection page header",
        caption: "Collection Header & View Toggles",
      },
      {
        src: "/case-studies/ethnic-story-collection-cards.png",
        alt: "Ethnic Story collection product cards with ratings and pricing",
        caption: "Product Cards & Review Proof",
      },
    ],
  },
  {
    id: "pdp",
    label: "Product Page (PDP)",
    headline: "Turn high-intent PDP traffic into orders.",
    subheadline:
      "Keep the buy box focused with XS–6XL pills, trust badges, and collapsible care & shipping accordions.",
    whyItMatters:
      "Paid ad traffic lands directly on product pages. Moving bulky size tables out of the buy box and placing exchange & COD reassurance below Add to Cart lifts checkout starts.",
    beforeItems: [
      "Giant size-chart table was embedded inline, crowding the buy box.",
      "Product description was a dense wall of bullets with no hierarchy.",
      "No verified customer reviews visible on the product page.",
    ],
    afterItems: [
      "Clean XS–6XL size grid with dedicated Size Chart & Find Your Size actions.",
      "4-item trust grid (7-day free exchange, COD, WhatsApp support, dispatch SLA).",
      "Collapsible care, cancellation, return & shipping accordions + reviews.",
    ],
    footerLeft: "PRODUCT PAGE",
    footerRight: "REMOVE BUY-BOX FRICTION",
    screenshots: [
      {
        src: "/case-studies/ethnic-story-pdp.png",
        alt: "Ethnic Story product detail page buy box and size selector",
        caption: "PDP Buy Box & XS–6XL Selector",
      },
      {
        src: "/case-studies/ethnic-story-pdp-trust.png",
        alt: "Ethnic Story PDP trust grid and collapsible accordions",
        caption: "Trust Badges & Accordions",
      },
    ],
  },
  {
    id: "size-trust",
    label: "Size Chart & Trust",
    headline: "Remove sizing anxiety before checkout.",
    subheadline:
      "Give fashion buyers an instant garment-measurement modal and clear return/exchange policies.",
    whyItMatters:
      "Sizing doubt is the biggest conversion killer in Indian D2C apparel. A dedicated modal with exact XS–6XL inch measurements plus 7-day free exchange boosts prepaid & COD confidence.",
    beforeItems: [
      "Garment measurements squeezed inline, breaking mobile & desktop alignment.",
      "Refund, Shipping, Privacy & Terms pages had cramped typography and layout.",
    ],
    afterItems: [
      "Dedicated Size Chart modal with clean XS–6XL inch garment measurements.",
      "7-day free size exchange reassurance placed right below Add to Cart.",
      "Readable Refund, Shipping & Delivery policy formatting across all devices.",
    ],
    footerLeft: "SIZE & POLICY TRUST",
    footerRight: "SET EXPECTATIONS BEFORE PAYMENT",
    screenshots: [
      {
        src: "/case-studies/ethnic-story-size-chart.png",
        alt: "Ethnic Story Size Chart modal with XS to 6XL garment measurements",
        caption: "Dedicated Size Chart Modal",
      },
      {
        src: "/case-studies/ethnic-story-pdp-trust.png",
        alt: "Ethnic Story 7-day free exchange and policy accordions",
        caption: "Exchange & Policy Clarity",
      },
    ],
  },
];

const FASHION_AUDIT_PILLARS = [
  {
    title: "Size & fit confidence.",
    detail:
      "Can shoppers pick their exact size (XS–6XL) with a dedicated size chart modal and clear exchange policy without leaving the buy box?",
  },
  {
    title: "Collection & lookbook discovery.",
    detail:
      "Can shoppers compare silhouettes, switch Model vs. Product views, and spot bestsellers without opening ten browser tabs?",
  },
  {
    title: "PDP trust & social proof.",
    detail:
      "Are verified customer reviews, shoppable Instagram looks, COD/UPI reassurance, and dispatch SLAs visible before Add to Cart?",
  },
  {
    title: "Mobile speed & navigation.",
    detail:
      "Does the header stay clean without duplicate menus, and do full-bleed product galleries load fast on 4G mobile connections?",
  },
];

export function FashionPageClient() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);

  const currentTab = REPORT_TABS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REPORT_TABS.length) % REPORT_TABS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REPORT_TABS.length);
  };

  return (
    <div>
      {/* 1. Hero Section (Modeled on oddit.co/pages/pets) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-block -rotate-2 px-3.5 py-1 rounded-full bg-[var(--bg-sky)] border border-[var(--border-ink)] text-xs font-bold text-[var(--accent)]">
              Blakcofi For Fashion
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.07] text-[var(--text-primary)] min-w-0">
              Turn more fashion shoppers into customers.
            </h1>

            <p className="text-lg text-[var(--text-muted)] max-w-xl">
              We audit D2C apparel &amp; ethnic wear stores and redesign the pages that make it harder to buy. See how 2 CRO audits helped Ethnic Story scale to 5x ROAS in 3 months.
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
                href="#ethnic-story-audit"
                className="btn-offset px-6 py-3.5 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-base font-bold"
              >
                See the redesign
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative pb-10 sm:pb-12">
            <button
              type="button"
              onClick={() =>
                setZoomedImage({
                  src: "/case-studies/ethnic-story-hero.png",
                  alt: "Ethnic Story live homepage hero screenshot",
                  caption: "Ethnic Story — Optimized Homepage Hero",
                })
              }
              className="group block w-full text-left relative rounded-2xl border border-[var(--border-ink)] overflow-hidden bg-[var(--bg-surface)] aspect-[16/10]"
            >
              <Image
                src="/case-studies/ethnic-story-hero.png"
                alt="Ethnic Story live homepage hero screenshot"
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

            {/* Overlapping Result Overlay Card */}
            <aside
              aria-label="Client conversion outcome"
              className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 sm:max-w-sm sm:ml-auto sm:-mt-14 relative z-10 space-y-2"
            >
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-xs font-bold">
                5x ROAS in 3 Months
              </div>
              <p className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
                “Two structured CRO audits across our homepage, product pages, size chart modal, and trust flows scaled paid efficiency to 5x ROAS in 3 months.”
              </p>
              <div className="text-xs font-bold text-[var(--accent)]">
                Ethnic Story — 2 Audits + CRO Optimization
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Brand Proof Band */}
      <section className="bg-[var(--bg-sky)] border-y border-[var(--border-ink)] py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-center text-xs font-bold text-[var(--text-muted)]">
            Some of the D2C &amp; fashion brands we’ve worked with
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

      {/* 3. Interactive Conversion Report Walkthrough */}
      <section
        id="ethnic-story-audit"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-bold text-[var(--accent)]">
            Walking through the work
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold min-w-0">
            Ethnic Story, before and after.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            See the exact UX and CRO changes from our 2 audits across Ethnic Story’s store—from homepage hero to product page, size chart modal, and policy trust.
          </p>
        </div>

        {/* 4-column quick summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Homepage",
              desc: "Unify duplicate menus, fix USP strips, and surface New Arrivals + IG lookbook proof.",
            },
            {
              title: "Collection Page",
              desc: "Add Model/Product toggles, verified review ratings, and crisp 2-column browsing.",
            },
            {
              title: "Product Page (PDP)",
              desc: "Separate bulky size tables from the buy box and stack COD/exchange trust below CTA.",
            },
            {
              title: "Size Chart & Trust",
              desc: "Launch a dedicated XS–6XL size modal and clear 7-day free exchange & policy pages.",
            },
          ].map((col) => (
            <div
              key={col.title}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-1.5"
            >
              <h3 className="text-sm font-extrabold">{col.title}</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {col.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Report Header + Tabs */}
        <div className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-extrabold">Ethnic Story</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-xs font-bold">
              5x ROAS Conversion Report
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Conversion Report Sections"
            className="flex flex-wrap items-center gap-2"
          >
            {REPORT_TABS.map((tab, idx) => (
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

        {/* Interactive Comparison Card */}
        <div className="card-framed rounded-3xl bg-[var(--bg-sky)] overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Narrative + Before/After Callouts */}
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

              {/* Right: Live Ethnic Story Page Screenshots */}
              <div className="lg:col-span-6 space-y-4">
                {currentTab.screenshots.map((shot) => (
                  <button
                    key={shot.src + shot.caption}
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

        {/* Carousel Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous audit section"
            className="btn-offset w-11 h-11 rounded-full bg-[var(--bg-mint)] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="text-xs font-bold text-[var(--text-muted)]">
            {activeIndex + 1} / {REPORT_TABS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next audit section"
            className="btn-offset w-11 h-11 rounded-full bg-[var(--bg-mint)] flex items-center justify-center"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 4. What We Audit on Fashion Ecommerce Websites */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold min-w-0">
            What we audit on fashion &amp; apparel ecommerce websites
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            We review the full shopping journey on Shopify and custom D2C storefronts to uncover UX leaks hurting your ROAS and conversion rate.
          </p>
        </div>

        {/* Featured Audit Preview Card (PDP + Size Chart) */}
        <div className="card-framed rounded-3xl bg-[var(--bg-surface)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-b lg:border-b-0 lg:border-r border-[var(--border-ink)]">
              <div className="relative min-h-60 border-b sm:border-b-0 sm:border-r border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <Image
                  src="/case-studies/ethnic-story-pdp.png"
                  alt="Ethnic Story PDP buy box optimization"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover object-top"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] border border-[var(--border-ink)] text-[11px] font-bold">
                  Optimized PDP Buy Box
                </span>
              </div>
              <div className="relative min-h-60 bg-[var(--bg-canvas)]">
                <Image
                  src="/case-studies/ethnic-story-size-chart.png"
                  alt="Ethnic Story dedicated Size Chart modal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover object-top"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[var(--bg-sky)] border border-[var(--border-ink)] text-[11px] font-bold">
                  Dedicated Size Chart Modal
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent)]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Fashion CRO Breakdown</span>
                </div>
                <div className="space-y-4">
                  {FASHION_AUDIT_PILLARS.map((pillar) => (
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

      {/* 5. Mid-Page Conversion CTA Band */}
      <section className="bg-[var(--bg-sky)] border-y border-[var(--border-ink)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold min-w-0">
              See how we’d transform your fashion store.
            </h2>
            <p className="text-base text-[var(--text-muted)] max-w-2xl">
              Send us a page from your store. We’ll redesign one section for free and show you what we changed and why.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-1">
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

          <div className="lg:col-span-4 card-framed rounded-2xl bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="text-xs font-extrabold text-[var(--accent)]">
              Included in every free teardown
            </div>
            {[
              "1 redesigned & build-ready mobile + desktop section",
              "Top UX leaks hurting paid ad ROAS",
              "Delivered async in 48 hours",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-xs font-semibold">
                <Check className="w-4 h-4 text-[var(--status-lift)] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Deliverables & Process Marquee */}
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

      {/* Lightbox Dialog */}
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
