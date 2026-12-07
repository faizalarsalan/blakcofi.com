# Competitor-Matched Wireframe Blueprint — `blakcofi.com`

Modeled directly on the live **13-section + Chrome** structure of `https://oddit.co`, adapted for **Blakcofi (Black Coffee)** serving both the **Indian** and **International** markets, with slots prepared for rebranded **Bear** case studies and portfolio work.

---

## Global Chrome

### 0A. Top Announcement Bar
- **Layout:** Full-width slim banner (`40px` height) at `y=0`
- **Content:** `Now booking Q1 CRO Teardowns for India & Global D2C brands.` + link `Claim a Free Section Redesign` (`/free-teardown`)

### 0B. Desktop Navigation Bar (1440px)
- **Left:** `Blakcofi` logo lockup (from `assets/brand/`) linking to `/`
- **Center Pill Bar** (bordered capsule with 4 nav items):
  1. `Optimize Existing Site` *(dropdown)*:
     - `Full Conversion Audits` (`/services/full-audit`)
     - `Mini UX Audits` (`/services/mini-audits`)
     - `Page Teardowns` · `FEEDBACK ONLY` (`/services/teardowns`)
     - `A/B Testing` · `NEW` (`/services/ab-testing`)
  2. `Design Something New` *(dropdown)*:
     - `Landing Page Design` (`/services/landing-pages`)
     - `Full Site Redesign` · `NEW` (`/services/site-design`)
  3. `Shopify & Web Dev` (`/services/development`)
  4. `Results` *(dropdown)*:
     - `Case Studies (Rebranded Work)` (`/work`)
     - `Client Reviews` (`/reviews`)
- **Right Controls:**
  - Market Switcher pill: `Global ($)` / `India (₹)`
  - Text link: `Book a Call` (`/book`)
  - Primary CTA button (offset shadow treatment): `Try Blakcofi Free` (`/free-teardown`)
- **Mobile (< 1024px):** Logo left + `Try Free` button + Menu drawer toggle right.

### 0C. Persistent Bottom Action Bar (Desktop)
- **Floating Pill (bottom-center):** `Start with a 15-min conversion intro` + `Book a Call` + `View Services`

---

## Homepage Section Map (13 Sections + Footer)

### Section 1: Hero (2-Column Split, Above the Fold)
- **Left Column:**
  - **H1 (Oddit-Matched D2C Headline Options):**
    - *Primary:* `A Sharp Perspective on Your D2C Customer Journey`
    - *Alt 1:* `Conversion-First Design for Fast-Growing D2C Brands`
    - *Alt 2:* `Turn More D2C Traffic Into Buyers—Without Breaking Your Brand`
  - **Subheadline:** `Conversion-optimized design and UX for fast-growing DTC brands in India & worldwide who want higher revenue without sacrificing brand quality.`
  - **Primary CTA:** `Get a Free Section Redesign` (`/free-teardown`)
  - **Secondary CTA:** `Explore Our Services` (`/#services`)
- **Right Column:**
  - Custom hero visual slot: Desktop + mobile before/after audit frame with Blakcofi brand graphic (`assets/portfolio/hero-preview-slot`).

### Section 2: Brand Logos & Conversion Signal Strip
- **Heading:** `Built for Fast-Growing Brands in India & Worldwide`
- **Marquee Track:** `[Client Logo Slots from Bear Portfolio]` paired with real approved metric pills (e.g., `[Metric Slot: +Add-to-Cart]` / `[Metric Slot: +Checkout Lift]`).

### Section 3: Value Proposition + Interactive Before/After Carousel
- **Header (Centered):**
  - **H2:** `Conversion-Optimized Design & UX for Brands That Move Fast.`
  - **Subcopy:** `Senior product designers and CRO strategists turning leaky product pages and clunky funnels into high-trust buying experiences—without bloated retainers.`
- **3-Column Showcase:**
  - **Left Column (2 stacked cards + `&` connector):**
    1. `Best-Practice UX & Navigation`
    2. `Conversion-Optimized Pages & Flows`
  - **Center Column (Interactive Carousel):**
    - Side-by-side **Before Blakcofi** vs. **After Blakcofi** mockup slider (`1 / 4` slides populated from `assets/case-studies/<slug>-before.webp` & `-after.webp`) with `Prev`, `Before/After Toggle`, `Next`.
  - **Right Column (2 stacked cards + `&` connector):**
    1. `Credible, Brand-First Visual Design`
    2. `Research-Backed Rationales & Test Ideas`

### Section 4: Horizontal Quote Marquee Ticker
- Full-width warm espresso/crema strip scrolling short founder pull-quotes + company marks (`[Quote Slots — populated from approved Bear client feedback]`).

### Section 5: Products & Services Bento Grid (`#services`)
- **Intro (Centered):**
  - Label: `Products & Services`
  - **H2:** `Get a Fresh Perspective on Your Most Important Touchpoints`
  - 3 inline pillars: `Conversion-Focused Design · Focused Messaging · Market-Tested UX`
- **Top Row (2-Column Asymmetric Bento):**
  - **Left Card (1/3 width — Build It):**
    - Preview box + label `BUILD IT` + **H3:** `Shopify & Web Development`
    - Copy: `Implement your Blakcofi audit, site designs, or D2C landing pages with our dev team.`
    - CTA: `Explore Shopify Dev` (`/services/development`)
  - **Right Card (2/3 width — Optimize):**
    - Dual preview boxes + label `STARTING AT $1,750 (INDIA TIERS AVAILABLE)` + **H3:** `Optimize an Existing Site`
    - Copy: `In-depth conversion analysis and redesigns of your full site, single pages, or targeted friction points—from a single hero or PDP buy box ($500 Minis) to your entire funnel ($2,250 Full Report / $1,750 per page Pro).`
    - Bottom split: CTA `Explore Conversion Audits` (`/services/full-audit`) + `[Client Quote Slot]`
- **Bottom Row (Full-Width Split Card — Design Something New):**
  - **Left:** Pricing label `STARTING AT $2,500` + **H3:** `Design Something New` + description (`Looking for an entirely new D2C page design? Built to spotlight your hero products, sharpen your messaging, and convert today's distracted shopper.`) + 4 checklist items (`3-Week Delivery`, `Mobile and Desktop Layouts Included`, `Reusable Design Assets (Components, Copy, Sections)`, `Kickoff Strategy Session`) + CTA `Explore Landing Pages` (`/services/landing-pages`)
  - **Right:** 2 vertical mockup slots + `[Client Quote Slot]`
- **Bottom Banner:** `Need a custom retainer or full-funnel sprint?` + `Book a Discovery Call` (`/book`)

### Section 6: 3-Column Process Pillars
1. **Fast, Async Delivery** — `Minimal meetings, sharp Loom walkthroughs, and structured Figma deliveries straight to your inbox.`
2. **Dev-Ready Designs** — `Every section, state, and mobile breakpoint built cleanly in Figma so your devs ship fast.`
3. **No Bloated Contracts** — `Fixed-scope audits or modular sprints. Buy exactly what moves your numbers today.`

### Section 7: Featured Founder Spotlight Carousel
- 2-column centered spotlight (`1 / 5` slides): Founder portrait slot on left; quote, name/role, brand mark, and `Got a Full Conversion Audit` link on right; circular prev/next controls below.

### Section 8: Rebranded Case Studies Carousel (`Bear -> Blakcofi`)
- **Header Row:** **H2:** `Actionable Redesigns Built to Lift CVR, AOV & LTV` + `See All Case Studies` (`/work`)
- **Horizontal Card Track:**
  - Category tag (`D2C APPAREL · INDIA`, `BEAUTY · GLOBAL`, `SAAS · US/UK`, `FOOD & BEV · INDIA`, etc.)
  - Cover visual (`assets/case-studies/<slug>-cover.webp`)
  - Bold outcome headline (`[Rebranded Bear Case Study #1–#6]`)
  - Founder headshot + short quote slot

### Section 9: Approval Rating / Trust Banner
- Centered 5-star/spark strip + **H3:** `[Verified Client Count & Rating Slot]` + `Try Blakcofi Free` button (`/free-teardown`)

### Section 10: Our Mission (2-Column Split)
- **Left:** Label `Our Mission` + **H2:** `Your Brand Should Empower — Not Overpower, Conversion` + 3 concise paragraphs (why ugly dark-pattern CRO kills brand trust, and why India + global brands win with clean hierarchy, fast mobile UX, and honest storytelling) + `Learn More About Blakcofi` (`/about`).
- **Right:** Custom editorial studio illustration (`assets/portfolio/mission-visual`).

### Section 11: Customer Reviews Multi-Card Slider
- 4–5 card horizontal track with 5-star indicators, short review text, brand logo slot, and category pill (`E-Commerce`, `SaaS`, `D2C India`).

### Section 12: Free Section Redesign Lead Magnet
- **Centered Block:**
  - **H2:** `Get Started With Blakcofi Free`
  - **Subcopy:** `Submit any page URL on your site—we'll send back one redesigned section plus a mini conversion teardown.`
  - **Interactive Form / CTA:** URL + Email + Market (`India` / `International`) -> `Get Free Teardown`
  - **Caption:** `100% Free · No Credit Card Required`

### Section 13: Bottom Benefit Marquee Strip
- Double-row scrolling benefit chips: `Fast Turnaround`, `Actionable Recommendations`, `Boost Paid Ad ROI`, `Zero Bloated Meetings`, `Mobile + Desktop Figma`, `Higher Checkout Trust`, `India & Global UX Expertise`, `Dev-Ready Handoff`.

### Footer (2-Column Split with Center Divider)
- **Left Column:**
  - Newsletter brand (`The Roast` / `Blakcofi Notes`): `Conversion design, UX teardowns, and growth breakdowns delivered weekly.`
  - Email input + `Get Conversion Tips` button
  - `Blakcofi` logo + `© Blakcofi. All rights reserved.`
- **Right Column:**
  - Top CTA block: `We care about craft and zero bullshit. Want sharper conversion rates? Let's talk.` + `Get a Free Teardown` + `Book a Call`
  - 6 Link Groups (`2 rows × 3 columns`):
    - **Services:** `Full Conversion Audits`, `Mini Audits`, `Landing Page Design`, `New Site Design`, `Shopify & Web Dev`, `Try Blakcofi Free`
    - **Resources:** `FAQs`, `Case Studies`, `Reviews`, `CRO Calculators`
    - **Contact:** `Email Us`, `Book a Call`
    - **Company:** `About Blakcofi`, `Bear -> Blakcofi Work`
    - **Social:** `X / Twitter`, `LinkedIn`, `YouTube`
    - **Legal:** `Privacy Policy`, `Terms of Use`
