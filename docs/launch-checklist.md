# Launch Checklist — GitHub, Vercel & GoDaddy (`blakcofi.com`)

## 1. First GitHub Push (Day 1)
Run in `blakcofi.com/`:
```powershell
git init -b main
git add .
git commit -m "feat: initial blakcofi.com website, Aperture Cup brand & security baseline"
git remote add origin https://github.com/<your-username>/blakcofi.com.git
git push -u origin main
```

## 2. Deploy Free on Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import your `blakcofi.com` GitHub repo.
2. Framework Preset is automatically detected as **Next.js**.
3. Add optional environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL=https://blakcofi.com`, and `RESEND_API_KEY` if wiring email notifications).
4. Click **Deploy**.

## 3. Connect GoDaddy Domain (`blakcofi.com`)
1. In Vercel Project -> **Settings -> Domains**, add `blakcofi.com` and `www.blakcofi.com`.
2. Open **GoDaddy -> My Products -> DNS -> Manage Zones** for `blakcofi.com`:
   - Add / update **A** record: Name `@`, Value `76.76.21.21`, TTL `600` seconds
   - Add / update **CNAME** record: Name `www`, Value `cname.vercel-dns.com`, TTL `600` seconds
3. Wait 5–30 minutes for DNS propagation; Vercel issues free automatic HTTPS/SSL certificates.

## 4. Drop In Your Rebranded Bear Case Studies
- Add before/after & cover images to `assets/case-studies/` (and copy web `.webp` versions to `public/case-studies/`).
- Update `src/content/case-studies/index.ts` with your verified brand names, metrics, and copy.
