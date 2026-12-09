import { unstable_cache } from "next/cache";
import { asc, desc, eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import { caseStudies, siteCreatives } from "@/db/schema";
import { CASE_STUDY_SLOTS, type CaseStudySlot } from "@/content/case-studies";

export interface SiteCreativesPayload {
  announcementText: string;
  announcementCta: string;
  heroHeadline: string;
  heroSubheadlineGlobal: string;
  heroSubheadlineIndia: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  priceFullAuditGlobal: string;
  priceFullAuditIndia: string;
  priceProPageGlobal: string;
  priceProPageIndia: string;
  priceMiniGlobal: string;
  priceMiniIndia: string;
  priceLandingGlobal: string;
  priceLandingIndia: string;
}

export const DEFAULT_CREATIVES: SiteCreativesPayload = {
  announcementText:
    "Booking D2C conversion teardowns & A/B sprints for India & Global brands.",
  announcementCta: "Claim a free section redesign",
  heroHeadline: "A Sharp Perspective on Your D2C Customer Journey",
  heroSubheadlineGlobal:
    "Conversion-optimized design and UX for fast-growing DTC brands worldwide who want higher performance without sacrificing brand quality.",
  heroSubheadlineIndia:
    "Conversion-optimized design and UX for fast-growing Indian D2C & global brands who want higher revenue without sacrificing brand quality.",
  heroPrimaryCta: "Get a Free Section Redesign",
  heroSecondaryCta: "Explore Our Products",
  priceFullAuditGlobal: "$2,250",
  priceFullAuditIndia: "₹69,000",
  priceProPageGlobal: "$1,750 / pg",
  priceProPageIndia: "₹54,000 / pg",
  priceMiniGlobal: "From $500",
  priceMiniIndia: "From ₹19,900",
  priceLandingGlobal: "Starting at $2,500",
  priceLandingIndia: "Starting at ₹99,000",
};

export interface PublicCaseStudy extends CaseStudySlot {
  coverImageUrl?: string;
  secondaryImageUrl?: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
}

export const getLiveCreatives = unstable_cache(
  async (): Promise<SiteCreativesPayload> => {
    if (!isDatabaseConfigured()) return DEFAULT_CREATIVES;
    try {
      await ensureSchema();
      const db = getDb();
      const rows = await db
        .select()
        .from(siteCreatives)
        .where(eq(siteCreatives.key, "homepage"));
      if (rows.length === 0) return DEFAULT_CREATIVES;
      const stored = rows[0].data as Partial<SiteCreativesPayload>;
      return { ...DEFAULT_CREATIVES, ...stored };
    } catch {
      return DEFAULT_CREATIVES;
    }
  },
  ["live-creatives"],
  { tags: ["site-content"], revalidate: 60 }
);

export const getPublishedCaseStudies = unstable_cache(
  async (): Promise<PublicCaseStudy[]> => {
    if (!isDatabaseConfigured()) return CASE_STUDY_SLOTS;
    try {
      await ensureSchema();
      const db = getDb();
      const rows = await db
        .select()
        .from(caseStudies)
        .where(eq(caseStudies.published, true))
        .orderBy(asc(caseStudies.sortOrder), desc(caseStudies.createdAt));

      if (rows.length === 0) return CASE_STUDY_SLOTS;

      return rows.map((row) => ({
        slug: row.slug,
        category: row.category,
        market: row.market === "India" ? "India" : "Global",
        brandLabel: row.brandLabel,
        monogram: row.brandLabel.trim().charAt(0).toUpperCase() || "B",
        headline: row.headline,
        scope: row.scope,
        summary: row.summary,
        metricHighlight: row.metricHighlight,
        coverImageUrl: row.coverImageUrl,
        beforeImageUrl: row.beforeImageUrl,
        afterImageUrl: row.afterImageUrl,
        status: row.metricHighlight || "Verified Case Study",
      }));
    } catch {
      return CASE_STUDY_SLOTS;
    }
  },
  ["published-case-studies"],
  { tags: ["site-content"], revalidate: 60 }
);
