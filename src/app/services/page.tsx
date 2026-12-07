"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { SERVICE_OFFERINGS } from "@/lib/site-data";
import { useMarket } from "@/lib/market-context";

export default function ServicesPage() {
  const { market, toggleMarket } = useMarket();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Productized CRO &amp; Design Packages
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            Fixed-scope audits, landing page sprints, and full development—priced clearly for both Global and Indian brands.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleMarket}
          className="btn-offset px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] text-sm font-bold shrink-0"
        >
          Showing: {market === "india" ? "India (₹ INR)" : "Global ($ USD)"} · Switch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICE_OFFERINGS.map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            className="card-framed rounded-2xl bg-[var(--bg-surface)] p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--bg-peach)] border border-[var(--border-ink)]">
                  {service.turnaround}
                </span>
                {service.badge && (
                  <span className="text-xs font-bold text-[var(--accent)]">
                    {service.badge}
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-extrabold">{service.title}</h2>
              <div className="text-2xl font-extrabold text-[var(--accent)] tabular-nums">
                {market === "india" ? service.priceIndia : service.priceGlobal}
              </div>
              <p className="text-sm text-[var(--text-muted)]">{service.summary}</p>

              <ul className="space-y-2 pt-2 text-sm">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[var(--status-lift)] shrink-0" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book"
                className="btn-offset px-4 py-2.5 rounded-xl bg-[var(--bg-mint)] text-sm font-bold inline-flex items-center gap-2"
              >
                <span>Start This Scope</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/free-teardown"
                className="px-4 py-2.5 rounded-xl border border-[var(--border-ink)] text-sm font-semibold hover:bg-[var(--bg-canvas)]"
              >
                Try Free Section First
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
