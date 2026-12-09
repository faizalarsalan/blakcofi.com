export interface CaseStudySlot {
  slug: string;
  category: string;
  market: "India" | "Global";
  brandLabel: string;
  monogram: string;
  headline: string;
  scope: string;
  summary: string;
  metricHighlight: string;
  status: string;
  coverImageUrl?: string;
  secondaryImageUrl?: string;
}

export const PORTFOLIO_CLIENT_NAMES = [
  "Ethnic Story",
  "Predator Perfume",
  "Adam Spirit",
  "White Muds",
  "Supreem Superfoods",
  "Bitamin Naturals",
  "Mayura Group",
  "BM Glasstech",
  "TrendsRB",
  "Skyrubys",
  "Petheal",
  "Bitsyboxy",
  "Avolay",
  "Dryorchids",
  "Sarlaxmi",
  "Sanaff",
  "Irorun",
  "Sparkvitals",
] as const;

/**
 * Verified portfolio case studies (Brand Bear past work rebranded to Blakcofi + Ethnic Story).
 * Any case studies published in admin.blakcofi.com override this list on the live site.
 */
export const CASE_STUDY_SLOTS: CaseStudySlot[] = [
  {
    slug: "ethnic-story-roas-cro",
    category: "Ethnic D2C Apparel",
    market: "India",
    brandLabel: "Ethnic Story",
    monogram: "E",
    headline: "5x ROAS in 3 Months via 2 Audits & 16-Point CRO Overhaul",
    scope: "2 Audits + Home, PDP & Trust CRO",
    summary:
      "Executed 2 deep CRO audits across Home, PDP, and Policy pages—fixing duplicate menus, full-width header/USP strips, shoppable IG feed, customer testimonials, dedicated Size Chart modal, scannable PDP copy, and verified reviews to reach 5x ROAS in 3 months.",
    metricHighlight: "5x ROAS in 3 Months",
    status: "2 Audits + CRO",
    coverImageUrl: "/case-studies/ethnic-story-hero.png",
    secondaryImageUrl: "/case-studies/ethnic-story-products.png",
  },
  {
    slug: "predator-perfume",
    category: "Luxury Fragrance",
    market: "India",
    brandLabel: "Predator Perfume",
    monogram: "P",
    headline: "3.7% CVR Custom Storefront for a 1M+ Creator Audience",
    scope: "Custom Single-SKU Shopify Build",
    summary:
      "Replaced a generic theme with a dark editorial single-product Shopify store, cinematic scroll storytelling, and impulse-confidence checkout—converting at 3.7% (2x industry average).",
    metricHighlight: "3.7% CVR (2x Avg)",
    status: "Sub-2s Load",
    coverImageUrl: "/case-studies/predator-perfume-hero.png",
  },
  {
    slug: "adam-spirit",
    category: "Premium Fragrance",
    market: "India",
    brandLabel: "Adam Spirit",
    monogram: "A",
    headline: "Premium Fragrance Rebuild Lifting CVR 28% in 60 Days",
    scope: "Shopify Redesign + Gift Upsell Flow",
    summary:
      "Rebuilt product storytelling, visual trust signals, and a gift-set checkout upsell flow so buyers felt confident at the premium price point—driving +28% CVR and +22% revenue.",
    metricHighlight: "+28% CVR Lift",
    status: "+22% Revenue",
  },
  {
    slug: "white-muds",
    category: "Organic Skincare",
    market: "India",
    brandLabel: "White Muds",
    monogram: "W",
    headline: "Editorial Skincare Identity Lifting Return Rate 27%",
    scope: "Editorial Storefront + Buyer Copy",
    summary:
      "Replaced a lookalike beige template with typography-led layouts, ingredient spotlights, and benefit-first copy—lifting CVR by 19% and repeat purchase rate by 27%.",
    metricHighlight: "+19% CVR",
    status: "+27% Return Rate",
  },
  {
    slug: "supreem-superfoods",
    category: "Health & Nutrition",
    market: "India",
    brandLabel: "Supreem Superfoods",
    monogram: "S",
    headline: "Science-Backed Proof Architecture Beating Launch Goals 25%",
    scope: "CRO Architecture + Cart Subscriptions",
    summary:
      "Turned an 80% PDP bounce rate around with ingredient science sections, scroll-depth proof, and a cart subscription upsell—exceeding month-3 revenue targets by 25% with 18% subs.",
    metricHighlight: "+25% Revenue",
    status: "18% Sub Rate",
    coverImageUrl: "/case-studies/supreem-superfoods-hero.png",
  },
  {
    slug: "bitamin-naturals",
    category: "Natural Supplements",
    market: "India",
    brandLabel: "Bitamin Naturals",
    monogram: "B",
    headline: "Lab-Certified Trust & Bundle Engine Driving +25% AOV",
    scope: "Trust Architecture + PDP Bundles",
    summary:
      "Transformed a 0.8% CVR storefront using lab certification displays, sourcing transparency, ingredient education, and PDP bundle recommendations—lifting AOV 25% and repeat orders 33%.",
    metricHighlight: "+25% AOV",
    status: "+33% Repeat",
    coverImageUrl: "/case-studies/bitamin-naturals-hero.png",
  },
  {
    slug: "mayura-group",
    category: "Real Estate Lead Gen",
    market: "India",
    brandLabel: "Mayura Group",
    monogram: "M",
    headline: "4x Qualified Lead Volume via Pre-Qualifying Funnel",
    scope: "Corporate Brand Site + Enquiry Funnel",
    summary:
      "Replaced an outdated site with immersive property showcases, prominent developer credentials, and a multi-step enquiry funnel—quadrupling qualified inbound leads within 60 days.",
    metricHighlight: "4x Lead Volume",
    status: "+60% Enquiries",
  },
  {
    slug: "bm-glasstech",
    category: "Industrial B2B",
    market: "Global",
    brandLabel: "BM Glasstech",
    monogram: "G",
    headline: "3x Inbound B2B Enquiries via Technical Specs & RFQ Flow",
    scope: "Product Catalogue + RFQ Funnel + SEO",
    summary:
      "Built a structured technical catalogue with compliance badges, client proof, high-intent manufacturer SEO, and an RFQ quote flow—tripling inbound B2B enquiries in under 3 months.",
    metricHighlight: "3x B2B Leads",
    status: "+45% Enquiries",
    coverImageUrl: "/case-studies/bm-glasstech-hero.png",
  },
];
