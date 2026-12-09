"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Globe } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useMarket } from "@/lib/market-context";
import type { SiteCreativesPayload } from "@/lib/content-service";

export function Navbar({
  creatives,
  isAdminHost = false,
}: {
  creatives: SiteCreativesPayload;
  isAdminHost?: boolean;
}) {
  const pathname = usePathname();
  const { market, toggleMarket } = useMarket();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (isAdminHost || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <div className="bg-[var(--bg-ink)] text-[var(--text-on-dark)] text-xs sm:text-sm py-2 px-4 text-center">
        <span>{creatives.announcementText} </span>
        <Link
          href="/free-teardown"
          className="underline decoration-[var(--accent)] underline-offset-4 font-semibold text-[var(--text-on-dark)] hover:text-[var(--accent)] whitespace-nowrap"
        >
          {creatives.announcementCta}
        </Link>
      </div>

      {/* Main Nav Bar */}
      <div className="bg-[var(--bg-canvas)]/95 backdrop-blur border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
          <Link href="/" aria-label="Blakcofi home" className="shrink-0">
            <BrandLogo variant="dark" />
          </Link>

          {/* Center Pill Navigation (Desktop — single-row whitespace-nowrap) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 px-2.5 py-1 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] text-[13px] font-medium whitespace-nowrap"
          >
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("optimize")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "optimize" ? null : "optimize")
                }
                aria-expanded={openMenu === "optimize"}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full hover:bg-[var(--bg-canvas)] transition-colors whitespace-nowrap"
              >
                <span>Optimize Existing Site</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
              {openMenu === "optimize" && (
                <div className="absolute left-0 top-full pt-2 w-64 whitespace-normal">
                  <div className="card-framed rounded-xl bg-[var(--bg-surface)] p-2 space-y-1">
                    <Link
                      href="/services#full-audit"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">Full Conversion Audit</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {market === "india"
                          ? creatives.priceFullAuditIndia
                          : creatives.priceFullAuditGlobal}{" "}
                        · 25+ page deck &amp; build specs
                      </div>
                    </Link>
                    <Link
                      href="/services#pro-redesign"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">Pro Page CRO Redesign</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {market === "india"
                          ? creatives.priceProPageIndia
                          : creatives.priceProPageGlobal}{" "}
                        · Complete page overhaul
                      </div>
                    </Link>
                    <Link
                      href="/services#mini-audits"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">Mini Conversion Audits</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {market === "india"
                          ? creatives.priceMiniIndia
                          : creatives.priceMiniGlobal}{" "}
                        · Nav, PDP, Cart, Checkout
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("design")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "design" ? null : "design")
                }
                aria-expanded={openMenu === "design"}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full hover:bg-[var(--bg-canvas)] transition-colors whitespace-nowrap"
              >
                <span>Design Something New</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
              {openMenu === "design" && (
                <div className="absolute left-0 top-full pt-2 w-64 whitespace-normal">
                  <div className="card-framed rounded-xl bg-[var(--bg-surface)] p-2 space-y-1">
                    <Link
                      href="/services#landing-pages"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">D2C Landing Page Design</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {market === "india"
                          ? creatives.priceLandingIndia
                          : creatives.priceLandingGlobal}{" "}
                        · 3-week sprint
                      </div>
                    </Link>
                    <Link
                      href="/book"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">Full Site Redesign</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        End-to-end store architecture &amp; UX
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/services#development"
              className="px-2.5 py-1.5 rounded-full hover:bg-[var(--bg-canvas)] transition-colors whitespace-nowrap"
            >
              Shopify &amp; Web Dev
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("results")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "results" ? null : "results")
                }
                aria-haspopup="menu"
                aria-expanded={openMenu === "results"}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-full hover:bg-[var(--bg-canvas)] transition-colors whitespace-nowrap"
              >
                <span>Case Studies</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
              {openMenu === "results" && (
                <div className="absolute right-0 top-full pt-2 w-68 whitespace-normal">
                  <div className="card-framed rounded-xl bg-[var(--bg-surface)] p-2 space-y-1">
                    <Link
                      href="/work"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">All Case Studies</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        8 verified D2C &amp; brand builds
                      </div>
                    </Link>
                    <Link
                      href="/pages/fashion"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">Fashion CRO</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        Ethnic Story — 5x ROAS in 3 months
                      </div>
                    </Link>
                    <Link
                      href="/pages/supplements"
                      onClick={() => setOpenMenu(null)}
                      className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-canvas)]"
                    >
                      <div className="font-semibold">Supplements CRO</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        Supreem &amp; Bitamin — +25% Revenue &amp; AOV
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Controls (whitespace-nowrap) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleMarket}
              aria-label="Toggle pricing currency between Global USD and India INR"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold hover:border-[var(--border-ink)] transition-colors whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
              <span>{market === "india" ? "India (₹)" : "Global ($)"}</span>
            </button>

            <Link
              href="/book"
              className="text-[13px] font-semibold hover:text-[var(--accent)] transition-colors px-2 py-1 whitespace-nowrap"
            >
              Book a Call
            </Link>

            <Link
              href="/free-teardown"
              className="btn-offset px-3.5 py-2 rounded-lg bg-[var(--bg-mint)] text-[var(--text-primary)] text-[13px] font-bold whitespace-nowrap"
            >
              Try Blakcofi Free
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleMarket}
              className="px-2.5 py-1.5 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] text-xs font-semibold whitespace-nowrap"
            >
              {market === "india" ? "₹ INR" : "$ USD"}
            </button>
            <Link
              href="/free-teardown"
              className="btn-offset px-3 py-1.5 rounded-lg bg-[var(--bg-mint)] text-xs font-bold whitespace-nowrap"
            >
              Try Free
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="p-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-surface)]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 space-y-3 text-sm">
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="block py-2 font-semibold border-b border-[var(--border-subtle)]"
            >
              Services &amp; Pricing
            </Link>
            <Link
              href="/work"
              onClick={() => setMobileOpen(false)}
              className="block py-2 font-semibold border-b border-[var(--border-subtle)]"
            >
              Case Studies
            </Link>
            <Link
              href="/pages/fashion"
              onClick={() => setMobileOpen(false)}
              className="block py-2 font-semibold border-b border-[var(--border-subtle)]"
            >
              Fashion CRO
            </Link>
            <Link
              href="/pages/supplements"
              onClick={() => setMobileOpen(false)}
              className="block py-2 font-semibold border-b border-[var(--border-subtle)]"
            >
              Supplements CRO
            </Link>
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="block py-2 font-semibold border-b border-[var(--border-subtle)]"
            >
              Book a Call
            </Link>
            <Link
              href="/free-teardown"
              onClick={() => setMobileOpen(false)}
              className="btn-offset block text-center py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] font-bold"
            >
              Get a Free Section Redesign
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
