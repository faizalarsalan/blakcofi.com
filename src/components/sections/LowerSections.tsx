"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, CheckCircle2 } from "lucide-react";
import {
  PROCESS_PILLARS,
  FEATURE_MARQUEE_ITEMS,
  FAQ_ITEMS,
} from "@/lib/site-data";
import type { PublicCaseStudy } from "@/lib/content-service";
import { PORTFOLIO_CLIENT_NAMES } from "@/content/case-studies";
import { useMarket } from "@/lib/market-context";

export function FreeTeardownForm({ compact = false }: { compact?: boolean }) {
  const { market } = useMarket();
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedMarket, setSelectedMarket] = useState<"global" | "india">(market);
  const [notes, setNotes] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/teardown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          email,
          phone,
          market: selectedMarket,
          notes,
          companyWebsite,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Request received. We will email your free section redesign.");
      setUrl("");
      setEmail("");
      setPhone("");
      setNotes("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="card-framed rounded-2xl bg-[var(--bg-mint)] p-6 text-left space-y-2 max-w-xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-[var(--status-lift)]">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span>Teardown Request Confirmed</span>
        </div>
        <p className="text-sm text-[var(--text-primary)]">{feedback}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-framed rounded-2xl bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4 max-w-xl mx-auto text-left"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="companyWebsite"
        value={companyWebsite}
        onChange={(e) => setCompanyWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="teardown-url" className="block text-xs font-bold mb-1">
            Store or Website URL
          </label>
          <input
            id="teardown-url"
            type="text"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="yourbrand.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm"
          />
        </div>
        <div>
          <label htmlFor="teardown-email" className="block text-xs font-bold mb-1">
            Work Email
          </label>
          <input
            id="teardown-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@yourbrand.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm"
          />
        </div>
      </div>

      {!compact && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="teardown-phone" className="block text-xs font-bold mb-1">
                Phone / WhatsApp Number
              </label>
              <input
                id="teardown-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210 or +1 ..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm"
              />
            </div>
            <div>
              <label htmlFor="teardown-market" className="block text-xs font-bold mb-1">
                Primary Market
              </label>
              <select
                id="teardown-market"
                value={selectedMarket}
                onChange={(e) =>
                  setSelectedMarket(e.target.value === "india" ? "india" : "global")
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm"
              >
                <option value="global">Global / US / UK ($ USD)</option>
                <option value="india">India D2C &amp; E-Commerce (₹ INR)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="teardown-notes" className="block text-xs font-bold mb-1">
              Short Note
            </label>
            <textarea
              id="teardown-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Which page (e.g. PDP, Cart, Hero) or conversion goal should we focus on?"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-sm resize-none"
            />
          </div>
        </>
      )}

      {status === "error" && (
        <p className="text-xs font-semibold text-[var(--accent)]" role="alert">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-offset w-full py-3 px-5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <span>
          {status === "submitting" ? "Submitting..." : "Get My Free Section Redesign"}
        </span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <p className="text-center text-xs text-[var(--text-muted)]">
        100% Free · No Credit Card Required · Delivered in 2 Business Days
      </p>
    </form>
  );
}

export function LowerSections({
  caseStudies,
}: {
  caseStudies: PublicCaseStudy[];
}) {
  const [regionFilter, setRegionFilter] = useState<"All" | "India" | "Global">("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleCases = caseStudies.filter((c) =>
    regionFilter === "All" ? true : c.market === regionFilter
  );

  return (
    <>
      {/* Section 6: 3-Column Process Pillars */}
      <section className="bg-[var(--bg-peach)] border-y border-[var(--border-subtle)] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROCESS_PILLARS.map((pillar, i) => (
            <div key={pillar.title} className="space-y-2">
              <div className="w-8 h-8 rounded-lg bg-[var(--bg-ink)] text-[var(--text-on-dark)] font-bold text-sm flex items-center justify-center tabular-nums">
                0{i + 1}
              </div>
              <h3 className="text-lg font-extrabold">{pillar.title}</h3>
              <p className="text-sm text-[var(--text-muted)]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Verified Portfolio Case Studies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold min-w-0">
              Actionable Recommendations Built to Lift CVR, AOV &amp; ROAS
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Verified D2C &amp; brand teardowns, custom builds, and CRO sprints across India and global markets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", "India", "Global"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRegionFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  regionFilter === tab
                    ? "bg-[var(--bg-ink)] text-[var(--text-on-dark)] border-[var(--border-ink)]"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-ink)]"
                }`}
              >
                {tab}
              </button>
            ))}
            <Link
              href="/work"
              className="btn-offset ml-1 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] text-xs font-bold"
            >
              See All Work
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCases.map((item) => (
            <article
              key={item.slug}
              className="card-framed rounded-2xl bg-[var(--bg-surface)] overflow-hidden flex flex-col justify-between"
            >
              <div>
                {item.coverImageUrl ? (
                  <div className="relative h-48 bg-[var(--bg-ink)] border-b border-[var(--border-subtle)] overflow-hidden">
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
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] text-[11px] font-bold">
                        {item.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-[11px] font-bold">
                        {item.metricHighlight || item.status}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[var(--bg-ink)] text-[var(--text-on-dark)] px-5 py-5 border-b border-[var(--border-ink)] flex items-end justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs text-[var(--text-on-dark-muted)]">
                        {item.category}
                      </div>
                      <div className="text-base font-extrabold truncate">
                        {item.brandLabel}
                      </div>
                      <div className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--bg-mint)] text-[var(--status-lift)] text-xs font-bold">
                        {item.metricHighlight || item.status}
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-5xl font-extrabold leading-none text-[var(--accent)] select-none shrink-0"
                    >
                      {item.monogram}
                    </span>
                  </div>
                )}

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                    <span>{item.brandLabel}</span>
                    <span className="text-[var(--accent)] font-bold">{item.market}</span>
                  </div>
                  <h3 className="text-lg font-extrabold leading-snug min-w-0">
                    {item.headline}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="truncate">{item.scope}</span>
                <span className="text-[var(--status-lift)] font-bold shrink-0">
                  {item.status}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Real Portfolio Client Strip */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-[var(--text-muted)]">
          <span className="text-[var(--text-primary)]">Brands built &amp; audited:</span>
          {PORTFOLIO_CLIENT_NAMES.map((brand) => (
            <span key={brand} className="whitespace-nowrap">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* Section 10: Our Mission (2-Col Split) */}
      <section className="bg-[var(--bg-sky)] border-y border-[var(--border-subtle)] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-sm font-semibold text-[var(--accent)]">Our Mission</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Your Brand Should Empower — Not Overpower, Conversion
            </h2>
            <p className="text-base text-[var(--text-primary)] max-w-2xl">
              Old-school CRO relies on loud timers, spammy popups, and generic templates that strip away what makes a D2C brand trustworthy.
            </p>
            <p className="text-base text-[var(--text-muted)] max-w-2xl">
              Blakcofi blends brand craft with conversion psychology—simplifying navigation, sharpening product pages, and removing checkout friction for brands across India and global markets.
            </p>
            <div className="pt-2">
              <Link
                href="/free-teardown"
                className="btn-offset inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--bg-surface)] text-sm font-bold"
              >
                <span>Test Us With a Free Redesign</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-6 space-y-4">
              <div className="font-extrabold text-lg">Brand-First CRO Checklist</div>
              <ul className="space-y-3 text-sm">
                <li className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                  <strong>1. Clarity First:</strong> Shoppers understand your product value in under 5 seconds.
                </li>
                <li className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                  <strong>2. Mobile Dominance:</strong> Designed thumb-first for 80%+ mobile D2C traffic.
                </li>
                <li className="p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                  <strong>3. Zero Dark Patterns:</strong> Higher checkout trust creates higher repeat LTV.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: Free Trial / Free Section Redesign */}
      <section className="bg-[var(--bg-peach)] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Get Started With Blakcofi Free
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
              Submit any URL on your website and get one redesigned section plus a mini conversion teardown—before spending a dollar or rupee.
            </p>
          </div>
          <FreeTeardownForm />
        </div>
      </section>

      {/* Section 13: Feature Marquee */}
      <div className="bg-[var(--bg-ink)] text-[var(--text-on-dark)] py-4 overflow-hidden border-y border-[var(--border-ink)]">
        <div className="marquee-track gap-8 text-sm font-semibold">
          {[...FEATURE_MARQUEE_ITEMS, ...FEATURE_MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="whitespace-nowrap px-3">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="card-framed rounded-xl bg-[var(--bg-surface)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[var(--text-muted)] border-t border-[var(--border-subtle)] pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
