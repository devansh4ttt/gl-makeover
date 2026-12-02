# Gorgeous Look Makeover (G L Makeover) — v2 Production Build

Art-directed bridal & party makeup website for **Manhari, Farrukhabad** running at **Rs. 0/month** on Cloudflare Workers + Cloudflare D1.

## What Changed in v2
- **9 Real HD Bridal & Party Photos (`public/images/*.webp`):** Replaced all AI models with real Instagram photography from G L Makeover, enhanced to DSLR clarity, cropped to clean 3:4 portrait frames (`840x1120`), and positioned with `object-position: center 20%`.
- **Removed "Authentic Vanity Kit Used" Banner:** Completely removed.
- **Zero-Overlap 15% Seasonal Offer Strip:** Stacked inside the unified sticky `<header>` above the nav bar with dynamic `ResizeObserver` `--header-h` clearance.
- **Zero AI Tells:** Single typeface (`DM Sans`, zero Inter, zero italics), strict 6-step type scale (`12/14/16/20/32/48px`), strict 8px spacing grid, zero glowing blobs, zero emoji icons, zero fake reviews, zero dead links.
- **Wrangler v4 & Fixed `/admin` Route:** `package.json` uses `wrangler@^4.0.0` and `src/worker.js` preserves Cloudflare Static Assets clean-URL headers so `/admin` loads cleanly with zero `ERR_INVALID_RESPONSE`.

## 3-Step Deploy
1. Upload the `gl-makeover/` folder contents to GitHub.
2. Create D1 database `gl-makeover-db`, paste its Database ID into `wrangler.toml`, and run `schema.sql` then `seed.sql` in D1 Console.
3. Import repo in Cloudflare Workers (`npx wrangler deploy`), add Secrets `SESSION_SECRET` (random 32+ chars) and `ADMIN_PASSWORD` (default `glmakeover2026`).
