# Gorgeous Look Makeover (G L Makeover) - Production Deployment Guide (v2.3 Liquid Glass)

Everything runs on ₹0/month using Cloudflare Workers (Static Assets) + Cloudflare D1 SQLite. No external database, no S3 bucket, and zero exposed API keys.

## 1. Exact GitHub Repository Layout
Unzip `gl-makeover-liquid-final.zip` and place all 20 inner files directly at the root of a new Private GitHub repository (e.g., `gl-makeover`):

```text
gl-makeover/
├── package.json
├── wrangler.jsonc
├── DEPLOY-GUIDE.md
├── src/
│   └── worker.js
└── public/
    ├── index.html
    ├── 404.html
    └── assets/
        ├── app.js
        ├── admin.js
        ├── scene3d.js
        ├── styles.css
        └── photos/
            ├── 01-hero-bridal-velvet.webp
            ├── 02-hd-bridal-window.webp
            ├── 03-airbrush-ivory-bride.webp
            ├── 04-reception-smoky-glam.webp
            ├── 05-engagement-rose-glam.webp
            ├── 06-haldi-dewy-floral.webp
            ├── 07-bridal-floral-bun.webp
            ├── 08-party-sider-sage.webp
            ├── 09-bridal-veil-draping.webp
            └── 10-vanity-atelier-kit.webp
```

## 2. Create the D1 Database (1 Minute)
1. Open Cloudflare Dashboard -> Storage & Databases -> D1 SQL Database -> Create.
2. Name it `gl-makeover-db` and click Create.
3. Copy the Database ID and replace `REPLACE_WITH_YOUR_D1_DATABASE_ID` inside `wrangler.jsonc`.
(All 10 D1 tables, makeup packages, add-ons, and verified studio bridal lookbook photos auto-seed on the first visit - no manual SQL required.)

## 3. Refreshing Existing D1 Media Rows (Only If Upgrading From v1)
If you already deployed v1 to the same D1 database, run this single query in Cloudflare D1 Console so the updated verified studio bridal photo titles and categories re-seed cleanly (and remove any old sample reviews):
```sql
DELETE FROM media;
DELETE FROM reviews;
```
Then reload your website once.

## 4. Deploy & Save Admin Password Secret
1. Cloudflare Dashboard -> Workers & Pages -> Create -> Import a repository -> select `gl-makeover` -> Save and Deploy.
2. Open the deployed Worker -> Settings -> Variables and Secrets -> Add -> Secret:
   - Variable name: `ADMIN_PASSWORD`
   - Value: Choose a strong password (12+ characters).
3. Click Deploy.

## 5. Live Health Verification
Open `https://<your-url>/api/v1/health` and confirm `{"ok":true,"version":"2.3.0","db":true,"admin":true}`.
