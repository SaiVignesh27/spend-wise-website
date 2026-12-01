# spend-wise-website

Public marketing and information website for SpendWise, a personal expense tracker and budget app. Built with Next.js (App Router), server-rendered for search engines, with a sitemap, robots file, and structured data.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Environment

Copy `.env.example` to `.env.production` (or `.env.local` for development) and set:

- `NEXT_PUBLIC_SITE_URL`: the public domain, with no trailing slash.
- `NEXT_PUBLIC_APP_DOWNLOAD_URL` (optional): the store or download link for the app.

Real environment files are git-ignored and must not be committed.

## Pages

- `/`: home
- `/features`: feature guide
- `/why-spendwise`: why the app is useful
- `/about`: what SpendWise is
- `/faq`: frequently asked questions
- `/sitemap.xml` and `/robots.txt`: generated for search engines
