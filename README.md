# Blakcofi (`blakcofi.com`)

Brand-first **CRO, UX Teardowns & High-Converting Design** studio serving **India & Global D2C / SaaS brands**.

## Repository Structure

```text
blakcofi.com/
├── .github/                  # CI workflows & PR templates (ready for day-1 GitHub push)
├── assets/                   # Master brand, portfolio & case-study media (source of truth)
│   ├── brand/                # Logo concepts, wordmarks, favicons
│   ├── case-studies/         # Rebranded Bear -> Blakcofi before/afters & screens
│   ├── portfolio/            # Work showcase assets
│   ├── icons/                # Custom SVG icons
│   └── og/                   # OpenGraph social preview images
├── docs/                     # Architecture, Design System, and Competitor Wireframe
│   ├── architecture.md
│   ├── design-system.md
│   └── wireframe.md
├── public/                   # Static files served directly by Next.js
├── src/                      # Application source (prepared for Next.js App Router)
│   ├── app/
│   ├── components/
│   ├── content/case-studies/
│   ├── lib/
│   └── styles/
├── .env.example              # Safe environment variable template
├── .gitignore
├── SECURITY.md               # Security & header baseline
└── vercel.json               # Production Vercel security headers & clean URLs
```

## Current Stage
1. **Stage 1 (Current):** Repository structure, security baseline, asset folders + initial logo concepts, and competitor-matched design & wireframe blueprint.
2. **Stage 2 (Next):** Initialize Next.js + Tailwind CSS in `src/`, build the interactive site, and verify locally.
3. **Stage 3:** Push to GitHub, deploy to Vercel (free Hobby tier), and connect GoDaddy DNS for `blakcofi.com`.
