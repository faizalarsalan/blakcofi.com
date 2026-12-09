"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { HumanChatWidget } from "@/components/ui/HumanChatWidget";

export function Footer({ isAdminHost = false }: { isAdminHost?: boolean }) {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [barDismissed, setBarDismissed] = useState(false);

  if (isAdminHost || pathname.startsWith("/admin")) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      <footer className="bg-[var(--bg-ink)] text-[var(--text-on-dark)] border-t border-[var(--border-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Newsletter */}
            <div className="lg:col-span-5 lg:border-r lg:border-[var(--text-muted)]/30 lg:pr-10 flex flex-col justify-between gap-10">
              <div className="space-y-4">
                <div className="text-lg font-bold">The Roast by Blakcofi</div>
                <p className="text-sm text-[var(--text-on-dark-muted)] max-w-md">
                  Conversion design teardowns, D2C checkout fixes, and real UX breakdowns delivered straight to your inbox.
                </p>

                {subscribed ? (
                  <div className="p-3.5 rounded-lg border border-[var(--status-lift)] bg-[var(--bg-ink-elevated)] text-sm">
                    You&apos;re in. Watch your inbox for our next conversion teardown.
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-2.5 max-w-md"
                  >
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Work email address
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="flex-1 px-3.5 py-2.5 rounded-lg bg-[var(--bg-ink-elevated)] border border-[var(--text-muted)]/50 text-sm text-[var(--text-on-dark)] placeholder:text-[var(--text-on-dark-muted)]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-sm font-bold transition-colors shrink-0"
                    >
                      Get Conversion Tips
                    </button>
                  </form>
                )}
              </div>

              <div className="space-y-2 pt-4">
                <BrandLogo variant="light" />
                <p className="text-xs text-[var(--text-on-dark-muted)]">
                  © {new Date().getFullYear()} Blakcofi (blakcofi.com). Built for India &amp; Global D2C brands.
                </p>
              </div>
            </div>

            {/* Right Column: CTA + 6 Link Groups */}
            <div className="lg:col-span-7 space-y-10">
              <div className="p-6 rounded-2xl bg-[var(--bg-ink-elevated)] border border-[var(--text-muted)]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-md">
                  <p className="text-base font-semibold text-[var(--text-on-dark)]">
                    We care about craft and zero bullshit. If you want higher conversion rates without bloated retainers, let&apos;s talk.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/free-teardown"
                    className="px-4 py-2.5 rounded-lg bg-[var(--bg-mint)] text-[var(--text-primary)] text-sm font-bold hover:opacity-95 transition-opacity"
                  >
                    Get a Free Teardown
                  </Link>
                  <Link
                    href="/book"
                    className="px-4 py-2.5 rounded-lg border border-[var(--text-on-dark)] text-[var(--text-on-dark)] text-sm font-semibold hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    Book a Call
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
                <div className="space-y-2.5">
                  <div className="font-bold text-[var(--text-on-dark)]">Services</div>
                  <ul className="space-y-2 text-[var(--text-on-dark-muted)]">
                    <li><Link href="/services#full-audit" className="hover:text-[var(--text-on-dark)]">Full Conversion Audits</Link></li>
                    <li><Link href="/services#mini-audits" className="hover:text-[var(--text-on-dark)]">Mini Audits</Link></li>
                    <li><Link href="/services#landing-pages" className="hover:text-[var(--text-on-dark)]">Landing Page Design</Link></li>
                    <li><Link href="/services#development" className="hover:text-[var(--text-on-dark)]">Shopify &amp; Web Dev</Link></li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="font-bold text-[var(--text-on-dark)]">Resources</div>
                  <ul className="space-y-2 text-[var(--text-on-dark-muted)]">
                    <li><Link href="/free-teardown" className="hover:text-[var(--text-on-dark)]">Try Blakcofi Free</Link></li>
                    <li><Link href="/work" className="hover:text-[var(--text-on-dark)]">Case Studies</Link></li>
                    <li><Link href="/pages/fashion" className="hover:text-[var(--text-on-dark)]">Fashion CRO</Link></li>
                    <li><Link href="/pages/supplements" className="hover:text-[var(--text-on-dark)]">Supplements CRO</Link></li>
                    <li><Link href="/#faq" className="hover:text-[var(--text-on-dark)]">FAQs</Link></li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <div className="font-bold text-[var(--text-on-dark)]">Contact</div>
                  <ul className="space-y-2 text-[var(--text-on-dark-muted)]">
                    <li><Link href="/book" className="hover:text-[var(--text-on-dark)]">Book a Call</Link></li>
                    <li><a href="mailto:hello@blakcofi.com" className="hover:text-[var(--text-on-dark)]">hello@blakcofi.com</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent Bottom-Left Intro Bar (Desktop LG+, never overlaps bottom-right chat pill) */}
      {!barDismissed && (
        <div className="hidden lg:flex fixed bottom-5 left-5 z-30 items-center gap-3 px-4 py-2.5 rounded-full bg-[var(--bg-peach)] border-2 border-[var(--border-ink)] shadow-[4px_4px_0_0_var(--border-ink)] text-sm">
          <span className="font-semibold text-[var(--text-primary)] pl-1">
            Get started with a 15-min conversion intro
          </span>
          <Link
            href="/book"
            className="px-3 py-1 rounded-full bg-[var(--bg-ink)] text-[var(--text-on-dark)] text-xs font-bold hover:opacity-90"
          >
            Book a Call
          </Link>
          <Link
            href="/#services"
            className="px-3 py-1 rounded-full border border-[var(--border-ink)] bg-[var(--bg-surface)] text-xs font-bold hover:bg-[var(--bg-canvas)]"
          >
            View Products
          </Link>
          <button
            type="button"
            onClick={() => setBarDismissed(true)}
            aria-label="Dismiss intro bar"
            className="p-1 rounded-full hover:bg-[var(--bg-canvas)]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Bottom-Right Chat Launcher */}
      <HumanChatWidget />
    </>
  );
}
