export interface ServiceOffering {
  slug: string;
  title: string;
  category: "optimize" | "design" | "build";
  badge?: string;
  priceGlobal: string;
  priceIndia: string;
  turnaround: string;
  summary: string;
  deliverables: string[];
  href: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    slug: "full-audit",
    title: "Full Conversion Audit",
    category: "optimize",
    badge: "Most Popular",
    priceGlobal: "$2,250",
    priceIndia: "₹69,000",
    turnaround: "5 business days",
    summary:
      "Deep conversion teardown of 1–2 high-leverage pages covering your top 10 friction points with custom design and development-ready builds.",
    deliverables: [
      "25+ page conversion audit deck",
      "Before & after section mockups",
      "Mobile + desktop design & development",
      "Loom walkthrough with priority roadmap",
    ],
    href: "/services#full-audit",
  },
  {
    slug: "pro-redesign",
    title: "Pro Page CRO Redesign",
    category: "optimize",
    priceGlobal: "$1,750 / page",
    priceIndia: "₹54,000 / page",
    turnaround: "7 business days",
    summary:
      "Top-to-bottom UX, copy hierarchy, navigation, and cart redesign for your highest-traffic D2C product or landing pages.",
    deliverables: [
      "50+ page conversion breakdown",
      "Complete page design & development",
      "Slide-in cart & navigation upgrades",
      "Copywriting & social proof hierarchy",
    ],
    href: "/services#pro-redesign",
  },
  {
    slug: "mini-audits",
    title: "Mini Conversion Audits",
    category: "optimize",
    badge: "Quick Fix",
    priceGlobal: "From $500",
    priceIndia: "From ₹19,900",
    turnaround: "3 business days",
    summary:
      "Targeted single-touchpoint fixes for Navigation ($500), PDP Buy Box ($500), Slide Cart ($500), Checkout ($750), or Quiz ($1,500).",
    deliverables: [
      "Focused audit on one key funnel step",
      "Redesigned mobile + desktop section build",
      "Implementation-ready dev annotations",
    ],
    href: "/services#mini-audits",
  },
  {
    slug: "landing-pages",
    title: "D2C Landing Page Design",
    category: "design",
    badge: "3-Week Sprint",
    priceGlobal: "Starting at $2,500",
    priceIndia: "Starting at ₹99,000",
    turnaround: "2–3 weeks",
    summary:
      "Purpose-built paid social and ad-traffic landing pages designed to spotlight hero products and lift ROAS.",
    deliverables: [
      "Kickoff strategy call with leadership",
      "Mobile & desktop design + development",
      "Reusable sections, copy & components",
      "Developer handoff specs",
    ],
    href: "/services#landing-pages",
  },
  {
    slug: "shopify-development",
    title: "Shopify & Web Development",
    category: "build",
    badge: "Build It",
    priceGlobal: "Custom Scope",
    priceIndia: "Custom Scope",
    turnaround: "1–3 weeks",
    summary:
      "Clean, fast production implementation of your Blakcofi audit, landing pages, or complete D2C storefront.",
    deliverables: [
      "Shopify Liquid / Headless Next.js build",
      "Core Web Vitals speed tuning",
      "QA across iOS, Android & desktop",
    ],
    href: "/services#development",
  },
];

export interface BeforeAfterSlide {
  id: string;
  title: string;
  pageType: string;
  marketFocus: string;
  afterImageUrl?: string;
  beforeIssues: string[];
  afterFixes: string[];
  beforeLayout: {
    header: string;
    primaryText: string;
    ctaLabel: string;
    frictionNote: string;
  };
  afterLayout: {
    header: string;
    primaryText: string;
    ctaLabel: string;
    liftNote: string;
  };
}

export const BEFORE_AFTER_SLIDES: BeforeAfterSlide[] = [
  {
    id: "pdp-buy-box",
    title: "PDP Buy Box & Mobile Trust Hierarchy",
    pageType: "Product Detail Page",
    marketFocus: "D2C · India & Global",
    afterImageUrl: "/case-studies/ethnic-story-pdp.png",
    beforeIssues: [
      "Price, shade selector & delivery info buried below fold",
      "Generic 'Add to Cart' competing with secondary links",
      "No clear UPI / COD or express shipping confidence cue",
    ],
    afterFixes: [
      "Sticky rating + single-line benefit stacked above CTA",
      "Visual swatch selector with instant stock & delivery ETA",
      "High-contrast primary button + scannable trust icons",
    ],
    beforeLayout: {
      header: "Cluttered multi-row header + tall banner",
      primaryText: "Long 4-line paragraph above variant buttons with low contrast.",
      ctaLabel: "Submit / Add",
      frictionNote: "CTA pushed below 800px fold on mobile",
    },
    afterLayout: {
      header: "Compact nav + direct benefit bar",
      primaryText: "Clear 1-line outcome promise + 3 scannable proof pills.",
      ctaLabel: "Add to Bag — Ships Today",
      liftNote: "Buy box + trust cues unified in first screen",
    },
  },
  {
    id: "slide-cart",
    title: "Slide-Out Cart & Free Shipping Bar",
    pageType: "Cart Drawer",
    marketFocus: "Shopify / D2C",
    afterImageUrl: "/case-studies/ethnic-story-cart-aov.jpg",
    beforeIssues: [
      "Empty white space below single item in cart drawer",
      "Hidden discount & shipping costs until checkout step 2",
      "No one-tap accessory cross-sell",
    ],
    afterFixes: [
      "Dynamic free-shipping progress bar at top of drawer",
      "1-click complementary add-on card inside drawer",
      "Clear checkout button with payment & return badges",
    ],
    beforeLayout: {
      header: "Your Cart (1)",
      primaryText: "Subtotal only; shipping calculated later at checkout.",
      ctaLabel: "Continue",
      frictionNote: "High cart abandonment from surprise fees",
    },
    afterLayout: {
      header: "Your Bag · Free shipping unlocked",
      primaryText: "Dynamic progress bar + 1-tap travel pouch cross-sell.",
      ctaLabel: "Secure Checkout",
      liftNote: "Removes fee surprises & raises order value",
    },
  },
  {
    id: "paid-hero",
    title: "Paid-Ad Landing Page Above-the-Fold",
    pageType: "Landing Page Hero",
    marketFocus: "Meta & Google Ads Traffic",
    afterImageUrl: "/case-studies/supreem-superfoods-hero.png",
    beforeIssues: [
      "Vague brand slogan that ignores why the shopper clicked",
      "3 competing buttons in the hero fighting for attention",
      "No social proof visible before scrolling",
    ],
    afterFixes: [
      "Outcome-led headline matching ad creative promise",
      "Single dominant primary CTA + anchor link to reviews",
      "Verified customer review badge anchored beside CTA",
    ],
    beforeLayout: {
      header: "Full site nav leaking paid traffic away",
      primaryText: "Crafted for modern lifestyles since day one.",
      ctaLabel: "Learn More / Shop / About",
      frictionNote: "Paid clicks bounce within 5 seconds",
    },
    afterLayout: {
      header: "Focused landing header with single jump CTA",
      primaryText: "All-day energy without the crash—see why shoppers switch.",
      ctaLabel: "Claim Starter Kit",
      liftNote: "Message match + single clear conversion path",
    },
  },
  {
    id: "nav-architecture",
    title: "Navigation & Category Discovery",
    pageType: "Header & Mega Menu",
    marketFocus: "Multi-SKU Storefronts",
    afterImageUrl: "/case-studies/ethnic-story-hero.png",
    beforeIssues: [
      "11 top-level nav links wrapping onto two lines",
      "Shoppers forced to guess internal collection names",
      "Search bar hidden inside icon menu on desktop",
    ],
    afterFixes: [
      "4 outcome-grouped categories + direct bestseller links",
      "Visual thumbnail cards inside dropdown menu",
      "Prominent free-audit or flagship CTA pinned right",
    ],
    beforeLayout: {
      header: "Home · About · Blog · Press · Shop · More · Contact",
      primaryText: "Text-only dropdown list with 18 nested links.",
      ctaLabel: "Shop All",
      frictionNote: "Choice paralysis slows product discovery",
    },
    afterLayout: {
      header: "Best Sellers · Shop by Goal · Bundles · Reviews",
      primaryText: "Visual category cards with bestseller badges.",
      ctaLabel: "Shop Best Sellers",
      liftNote: "Cuts clicks-to-product in half",
    },
  },
];

export const PROCESS_PILLARS = [
  {
    title: "Fast, Async Delivery",
    description:
      "Zero bloated status meetings. We audit, design, and walk you through every change via Loom walkthroughs and live, production-ready builds.",
  },
  {
    title: "Design + Production Code",
    description:
      "Every redesigned section, copy block, and mobile breakpoint is built cleanly for Shopify or Next.js so you ship without guesswork.",
  },
  {
    title: "No Retainers, No Contracts",
    description:
      "Fixed-scope pricing in USD or INR. Buy only the audit or page sprint you need right now—scale up whenever you want.",
  },
];

export const FEATURE_MARQUEE_ITEMS = [
  "3-Week Landing Page Delivery",
  "Up to 50+ Actionable Fixes",
  "A Fresh CRO Perspective",
  "Boost Paid Ad ROI",
  "Zero Mandatory Meetings",
  "Mobile + Desktop Design & Dev",
  "Reduce Cart Abandonment",
  "India & Global Checkout UX",
  "Dev-Ready Handoff",
  "Brand-First Conversion Design",
];

export const FAQ_ITEMS = [
  {
    q: "How is Blakcofi different from traditional CRO agencies?",
    a: "Traditional agencies lock you into 6-month retainers and spend weeks in discovery calls. Blakcofi delivers fixed-scope audits, custom design and development, and fast implementation sprints asynchronously—giving you clear deliverables in days, not quarters.",
  },
  {
    q: "Do you work with both Indian D2C brands and international brands?",
    a: "Yes. We tailor checkout flows, trust signals, and pricing for both markets—handling UPI/COD/mobile-speed nuances for India and subscription, Shopify Plus, and AOV optimization for global brands.",
  },
  {
    q: "What do I get in the Free Section Redesign?",
    a: "Send us one URL from your online store. Within 2 business days, we redesign one high-impact section (like your hero or PDP buy box) and send a build-ready visual mockup with a short conversion breakdown—completely free, no credit card required.",
  },
  {
    q: "Is Shopify or Next.js development included?",
    a: "We handle both conversion design and full production development—from Shopify Liquid themes to custom Next.js storefronts—so you can ship directly without managing separate agencies.",
  },
];
