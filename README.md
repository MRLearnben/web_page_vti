# VTI Solutions — Static EdTech Website

Static website built with **Astro 5**, **Tailwind CSS**, and **TypeScript** for **VTI Solutions**, serving UG/PG Arts & Science students, Engineering students, Working Professionals, and College Institutions.

## Local Development

```bash
npm install
npm run dev
```

## Production Static Build

```bash
npm run build
```

Outputs static HTML, CSS, JS, and `sitemap-index.xml` to `dist/`.

## Deploying for Free on Cloudflare Workers (Static Assets)

This project is pre-configured with `wrangler.jsonc` (`assets.directory = "./dist"`):

1. Authenticate Wrangler with your free Cloudflare account (one-time):
   ```bash
   npx wrangler login
   ```
2. Build and deploy:
   ```bash
   npm run deploy
   ```
3. Attach your custom domain under **Cloudflare Dashboard → Workers & Pages → vti-solutions → Settings → Domains & Routes**.

## Updating Content

- **Brand & Contact Info**: `src/data/site.ts`
- **Programs (9 tracks)**: `src/content/programs/*.mdx`
- **Alumni Outcomes**: `src/content/outcomes/*.json`
- **Mentors**: `src/content/mentors/*.json`
- **Career Guides**: `src/content/resources/*.mdx`
