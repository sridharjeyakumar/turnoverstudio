# TurnoverStudio

Next.js (App Router) site with SEO built in, Decap CMS for content editing,
and MongoDB for dynamic data (contact form leads).

## Stack

- **Next.js 14 + TypeScript** — Metadata API, `sitemap.ts`, `robots.ts`, JSON-LD
- **Tailwind CSS**
- **Decap CMS** at `/admin` — git-based, edits Markdown in `content/blog`
- **MongoDB** — stores contact form submissions via `/api/contact`

## Setup

```bash
npm install
cp .env.example .env.local   # fill in MONGODB_URI, MONGODB_DB, NEXT_PUBLIC_SITE_URL
npm run dev
```

## Decap CMS

Enable Netlify Identity + Git Gateway on your hosting provider (or swap the
`backend` in `public/admin/config.yml` to `github` with OAuth) so editors can
log in at `/admin` and publish posts as commits to `content/blog`.

## Content vs. database

Decap CMS is git-based by design — there is no official MongoDB backend for
it. So content (blog posts) lives as Markdown files editable through the CMS,
while MongoDB is used for the data that isn't part of the content model: form
submissions/leads collected via `/api/contact`.
