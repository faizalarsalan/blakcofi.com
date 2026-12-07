# Security Policy & Production Baseline — blakcofi.com

## 1. Repository & Secret Hygiene
- `.env` and `.env.*` are gitignored; only `.env.example` with placeholder keys may be committed.
- All production secrets (email/form webhooks, CAPTCHA/Turnstile keys, analytics tokens) live exclusively in **Vercel Environment Variables** (encrypted at rest, scoped to Production / Preview).
- Never embed private API keys in `NEXT_PUBLIC_*` variables.

## 2. HTTP Security Headers (Enforced via `vercel.json` + Next.js)
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options`: `nosniff`
- `X-Frame-Options`: `DENY` (prevents clickjacking)
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=(), interest-cohort=()`
- **Content-Security-Policy (CSP)**: Configured with strict `default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, and nonce/hash policies upon Next.js initialization.

## 3. Form & Lead-Capture Protection
- All server actions / API routes (e.g., *Free Section Teardown*, *Book a Call*) must enforce:
  - Strict schema validation (Zod) with URL & email sanitization.
  - Rate limiting per IP and bot protection (honeypot + Cloudflare Turnstile or Vercel BotID).
  - No raw HTML injection or unescaped user-supplied URLs in rendered templates.

## 4. Dependency & Supply-Chain Security
- GitHub Dependabot & CI checks (`npm audit --audit-level=high`, ESLint, TypeScript strict mode) run on every pull request.
- Lockfiles (`package-lock.json`) are committed to ensure deterministic Vercel builds.

## Reporting a Vulnerability
Please report security issues privately to `security@blakcofi.com`. Do not open public GitHub issues for sensitive vulnerabilities.
