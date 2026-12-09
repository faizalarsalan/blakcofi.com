import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function NotFound() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center space-y-6">
      <div className="flex justify-center pb-2">
        <Link href="/" aria-label="Blakcofi home">
          <BrandLogo variant="dark" />
        </Link>
      </div>

      <div className="inline-block px-3.5 py-1 rounded-full bg-[var(--bg-peach)] border border-[var(--border-ink)] text-xs font-bold tabular-nums">
        404 · Page Not Found
      </div>

      <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">
        This page slipped out of the funnel.
      </h1>

      <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto">
        The link may be outdated or moved—unlike a leaky checkout, this one is easy to fix. Jump back home or grab a free section redesign.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
        <Link
          href="/"
          className="btn-offset px-6 py-3 rounded-xl bg-[var(--bg-surface)] text-sm font-bold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>

        <Link
          href="/free-teardown"
          className="btn-offset px-6 py-3 rounded-xl bg-[var(--bg-mint)] text-sm font-bold inline-flex items-center gap-2"
        >
          <span>Get a Free Section Redesign</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
