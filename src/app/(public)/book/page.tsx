import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Mail, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Discovery Call",
  description:
    "Book a 15-minute CRO intro call with Blakcofi for full-site redesigns, custom sprints, or India & Global Shopify development.",
  alternates: {
    canonical: "/book",
  },
};

export default function BookPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="space-y-3 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold">
          Book a 15-Minute Intro Call
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-muted)]">
          Zero pushy sales decks. Share your store URL and goals—we&apos;ll tell you straight up which audit or sprint moves your conversion needle fastest.
        </p>
      </div>

      <div className="card-framed rounded-2xl bg-[var(--bg-surface)] p-7 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center gap-2 font-bold">
              <Calendar className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>IST &amp; Global Timezones</span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Flexible booking slots covering India (IST), UK/EU, and US timezones.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center gap-2 font-bold">
              <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Prefer Async?</span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Email{" "}
              <a href="mailto:hello@blakcofi.com" className="underline font-semibold">
                hello@blakcofi.com
              </a>{" "}
              or claim a free section teardown first.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-dashed border-[var(--border-ink)] bg-[var(--bg-peach)] p-6 text-center space-y-3">
          <div className="font-bold text-base">
            Connect Your Cal.com or Calendly Booking URL
          </div>
          <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto">
            Ready to embed your live calendar link here, or start right away with our automated free teardown intake.
          </p>
          <Link
            href="/free-teardown"
            className="btn-offset inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold"
          >
            <span>Request Free Section Redesign Instead</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
