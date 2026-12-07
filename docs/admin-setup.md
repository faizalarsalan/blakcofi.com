# Admin Backend & `admin.blakcofi.com` Setup Guide

## 1. Provision Storage in Vercel Dashboard (Free Tier)
1. Open your **`blakcofi`** project on Vercel → **Storage** tab:
   - **Neon Postgres:** Click **Connect Store / Browse Marketplace → Neon** (auto-injects `DATABASE_URL`).
   - **Vercel Blob:** Click **Create Store → Blob** (auto-injects `BLOB_READ_WRITE_TOKEN`).
   *(Tables `leads`, `case_studies`, `site_creatives`, and Better Auth tables auto-initialize on first request via `src/db/ensure-schema.ts`.)*

## 2. Add Auth Environment Variables in Vercel
In Vercel Project → **Settings → Environment Variables**:
- `BETTER_AUTH_SECRET` — random 32+ character string (e.g. `openssl rand -base64 32`)
- `BETTER_AUTH_URL` — `https://admin.blakcofi.com` *(Production only; leave unset for Preview)*
- `ADMIN_EMAILS` — comma-separated list of authorized admin emails (e.g. `faizalarsalan2003@gmail.com`)

## 3. Connect `admin.blakcofi.com`
1. In Vercel Project → **Settings → Domains**, add **`admin.blakcofi.com`**.
2. In **GoDaddy DNS Management** for `blakcofi.com`, add:
   - **Type:** `CNAME` · **Name:** `admin` · **Value:** `cde38dd01dfc9077.vercel-dns-017.com` · **TTL:** `1 Hour`
3. Once SSL is issued, open **`https://admin.blakcofi.com`** → click **"First time here? Create your allowlisted admin account"** using an email listed in `ADMIN_EMAILS`.
