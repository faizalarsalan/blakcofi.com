export interface CaseStudySlot {
  slug: string;
  category: string;
  market: "India" | "Global";
  brandLabel: string;
  headline: string;
  scope: string;
  summary: string;
  status: "Ready for Bear Data" | "Template Slot";
}

/**
 * Structured slots for rebranded Bear -> Blakcofi case studies.
 * Replace `brandLabel`, `headline`, and `summary` with your verified Bear portfolio metrics & client visuals in `assets/case-studies/`.
 */
export const CASE_STUDY_SLOTS: CaseStudySlot[] = [
  {
    slug: "bear-slot-d2c-apparel",
    category: "D2C Apparel",
    market: "India",
    brandLabel: "Bear Portfolio Slot 01",
    headline: "Mobile PDP & Size-Guide Clarity Overhaul",
    scope: "Full Conversion Audit + Slide Cart",
    summary:
      "Rebranded Bear case study slot ready for verified Indian D2C apparel metrics and before/after screenshots.",
    status: "Ready for Bear Data",
  },
  {
    slug: "bear-slot-beauty-skincare",
    category: "Beauty & Skincare",
    market: "Global",
    brandLabel: "Bear Portfolio Slot 02",
    headline: "Subscription Buy-Box & Routine Bundle Redesign",
    scope: "Pro Page CRO Redesign",
    summary:
      "Rebranded Bear case study slot ready for verified global skincare before/after visuals and conversion figures.",
    status: "Ready for Bear Data",
  },
  {
    slug: "bear-slot-food-bev",
    category: "Food & Beverage",
    market: "India",
    brandLabel: "Bear Portfolio Slot 03",
    headline: "First-Screen Offer & UPI Checkout Trust Flow",
    scope: "Landing Page + Checkout Mini",
    summary:
      "Rebranded Bear case study slot ready for D2C F&B portfolio screens and approved founder quote.",
    status: "Ready for Bear Data",
  },
  {
    slug: "bear-slot-electronics-d2c",
    category: "Consumer Electronics",
    market: "Global",
    brandLabel: "Bear Portfolio Slot 04",
    headline: "Product Comparison & Bundle Funnel Simplification",
    scope: "Full Site Redesign",
    summary:
      "Rebranded Bear case study slot ready for international D2C consumer electronics conversion outcomes.",
    status: "Ready for Bear Data",
  },
  {
    slug: "bear-slot-home-lifestyle",
    category: "Home & Lifestyle",
    market: "Global",
    brandLabel: "Bear Portfolio Slot 05",
    headline: "Visual Mega-Menu & High-AOV Cart Upsells",
    scope: "Navigation + Cart Mini Audits",
    summary:
      "Rebranded Bear case study slot ready for home goods before/after portfolio media.",
    status: "Ready for Bear Data",
  },
  {
    slug: "bear-slot-wellness-supplement",
    category: "Health & Wellness",
    market: "India",
    brandLabel: "Bear Portfolio Slot 06",
    headline: "Paid Social Landing Page & Ingredient Proof Stack",
    scope: "D2C Landing Page Sprint",
    summary:
      "Rebranded Bear case study slot ready for wellness D2C campaign results.",
    status: "Ready for Bear Data",
  },
];
