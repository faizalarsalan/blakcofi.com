import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ServicesBentoSection } from "@/components/sections/ServicesBentoSection";
import { LowerSections } from "@/components/sections/LowerSections";
import {
  getLiveCreatives,
  getPublishedCaseStudies,
} from "@/lib/content-service";
import { FAQ_ITEMS } from "@/lib/site-data";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const [creatives, caseStudies] = await Promise.all([
    getLiveCreatives(),
    getPublishedCaseStudies(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://blakcofi.com/#organization",
        name: "Blakcofi",
        url: "https://blakcofi.com",
        email: "hello@blakcofi.com",
        description:
          "Brand-first D2C conversion rate optimization (CRO), UX teardowns, and Shopify/Next.js development for brands in India and worldwide.",
        areaServed: ["IN", "US", "GB", "Worldwide"],
        priceRange: "$500 - $2,500+",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection creatives={creatives} />

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="text-base sm:text-lg font-extrabold">
            Built for Fast-Growing D2C &amp; E-Commerce Brands in India &amp; Worldwide
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-[var(--text-muted)]">
            <span className="px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              Bear Portfolio Rebranded → Blakcofi
            </span>
            <span className="px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              Shopify &amp; Custom Storefronts
            </span>
            <span className="px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              India (₹ INR) &amp; Global ($ USD)
            </span>
            <span className="px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              Async Design, Dev + Loom Delivery
            </span>
          </div>
        </div>
      </section>

      <BeforeAfterSection />
      <ServicesBentoSection creatives={creatives} />
      <LowerSections caseStudies={caseStudies} />
    </>
  );
}
