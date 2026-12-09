import type { Metadata } from "next";
import { FreeTeardownForm } from "@/components/sections/LowerSections";

export const metadata: Metadata = {
  title: "Free Section Redesign",
  description:
    "Submit any page URL on your website and receive a free mobile & desktop section redesign plus conversion teardown from Blakcofi.",
  alternates: {
    canonical: "/free-teardown",
  },
};

export default function FreeTeardownPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-center">
      <div className="space-y-3">
        <div className="inline-block px-3 py-1 rounded-full bg-[var(--bg-mint)] border border-[var(--border-ink)] text-xs font-bold">
          100% Free · No Credit Card Required
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold">
          Get a Free Redesigned Section of Your Store
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl mx-auto">
          Pick any product page, homepage hero, or landing page. Our team will redesign one high-impact section and explain the conversion fixes in 2 business days.
        </p>
      </div>

      <FreeTeardownForm />
    </div>
  );
}
