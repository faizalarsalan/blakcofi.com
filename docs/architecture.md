# Architecture & Launch Plan — blakcofi.com

## 1. Tech Stack & Hosting
- **Framework:** Next.js (App Router, TypeScript strict mode) + Tailwind CSS
- **Deployment:** Vercel (Free Hobby tier) connected directly to GitHub `main` branch (automatic preview deployments on PRs, instant production deploy on push)
- **Domain:** `blakcofi.com` registered on GoDaddy

## 2. Folder Ownership
- `.github/` — CI pipeline (lint, typecheck, production build) and PR template
- `assets/` — Master media library (logos, favicons, Bear -> Blakcofi case study screens, OG templates)
- `docs/` — Design system, competitor-matched wireframe, and architectural docs
- `public/` — Web-optimized static assets served at `/`
- `src/app/` — App Router pages (`/`, `/work`, `/work/[slug]`, `/services`, `/free-teardown`, `/pricing`) and secure API route handlers
- `src/components/layout/` — Navbar, Footer, MobileDrawer, MarketSwitch (`India ₹` / `Global $`)
- `src/components/sections/` — Hero, LogoStrip, BeforeAfterShowcase, ProcessSteps, PackageTiers, CaseStudyGrid, FreeTeardownBanner, FAQAccordion
- `src/components/ui/` — Button, Badge, BeforeAfterSlider, Modal, FormField
- `src/content/case-studies/` — Structured JSON/MDX records for rebranded Bear -> Blakcofi work

## 3. Rebranding Strategy (Bear -> Blakcofi)
Existing Bear case studies and portfolio work are adapted into `src/content/case-studies/<slug>.json`:
- **Rebranded Attribution:** All deliverables, captions, and visual headers reflect `Blakcofi`.
- **Dual-Market Positioning:** Every service & case study supports both **Indian D2C / SaaS** (razor-sharp mobile UX, UPI/COD trust signals, INR pricing) and **Global D2C / SaaS** (Shopify Plus, subscription UX, USD pricing).
- **Zero-Hype Framing:** Specific before/after design friction points and measurable outcomes clearly presented without bloated agency jargon.

## 4. GoDaddy DNS -> Vercel Connection Plan (Stage 3)
1. Push repository to GitHub (`main` branch).
2. Import project in Vercel -> add custom domain `blakcofi.com` and `www.blakcofi.com`.
3. In GoDaddy DNS Management for `blakcofi.com`:
   - `A` record: `@` -> `76.76.21.21`
   - `CNAME` record: `www` -> `cname.vercel-dns.com`
4. Verify automatic SSL certificate issuance in Vercel.
