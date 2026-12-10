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

## Deploying for Free on Cloudflare Pages

1. Push this repository to GitHub (private or public).
2. Open **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Use these build settings:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Attach your custom domain under **Custom domains**.

## Updating Content

- **Brand & Contact Info**: `src/data/site.ts`
- **Programs (9 tracks)**: `src/content/programs/*.mdx`
- **Alumni Outcomes**: `src/content/outcomes/*.json`
- **Mentors**: `src/content/mentors/*.json`
- **Career Guides**: `src/content/resources/*.mdx`
