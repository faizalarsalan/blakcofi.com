# Blakcofi Asset Library (`assets/`)

Source-of-truth repository for all brand, portfolio, and case-study media used across `blakcofi.com`.

## Folder Structure
- `brand/` — Logos, wordmarks, favicons, and brand marks (vector `.svg` sources).
- `case-studies/` — Rebranded Bear -> Blakcofi case study screenshots (`<slug>-before.webp`, `<slug>-after.webp`, `<slug>-hero.webp`).
- `portfolio/` — Full-page design & Shopify/custom build showcase imagery.
- `icons/` — Custom UI icons and diagram symbols.
- `og/` — OpenGraph (`1200x630`) social preview cards for homepage and case studies.

## Rules
1. Always store original high-res / vector source files here first.
2. Optimize web-served assets (`.webp` / `.svg`) before copying to `public/`.
3. Keep filenames lowercase kebab-case (`client-slug-before.webp`) with zero spaces.
