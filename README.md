# SEOScribe — Production-Ready Frontend + Minimal Backend (Starter)

This starter is designed to plug into your existing Cloudflare Worker API (`PUBLIC_API_URL`) while giving you a premium, animated, SEO-focused React frontend and a minimal Node proxy for auth/quota endpoints.

## Highlights
- Vite + React + React Router + Tailwind + Framer Motion
- Four SEO-optimized landing pages targeting:
  - `/` — **article writer**
  - `/ai-writer` — **ai writer**
  - `/writing-tool` — **writing tool**
  - `/seo-content` — **seo content**
- Structured data (JSON-LD), metas, canonical, OpenGraph/Twitter
- Dark mode, glass UI, micro-interactions
- Dashboard with **quota** display and **Generate Draft** wired to Worker `/api/draft`
- Login via **Supabase Magic Link** (calls Worker `/auth/magic-link` and `/auth/callback`)
- Optional Node proxy (`backend/`) for auth & quotas (front-end can call Worker directly by setting `VITE_API_BASE`)

## Quickstart

```bash
# 1) Unzip and enter folder
cd seoscribe-pro

# 2) Create your environment file from the sample
cp .env.sample .env
# Edit .env and fill real values

# 3) Install deps
npm install

# 4) Run both front & back in dev
npm run dev
# Frontend on http://localhost:5173  | Backend on http://localhost:4000

# 5) Build and zip artifact
npm run build
npm run zip
```

## Environment

Create `.env` at project root:

```
# Frontend
VITE_API_BASE=https://seoscribe.frank-couchman.workers.dev
VITE_FRONTEND_URL=http://localhost:5173

# Supabase (used by Worker endpoints you already have)
SUPABASE_URL=https://YOUR-SUPABASE-PROJECT.supabase.co
SUPABASE_ANON_KEY=replace_me

# Optional local backend proxy
BACKEND_PORT=4000
JWT_SECRET=replace_me

# Stripe (optional – proxied to Worker if configured)
STRIPE_PRICE_PRO=price_XXXX

# Worker (if you want to use sample worker cron)
WORKER_SECRET=replace_me
REFRESH_CRON=0 0 * * *
```

> **Note:** In production, set `VITE_API_BASE` to your Worker domain (e.g. `https://seoscribe.frank-couchman.workers.dev`).

## Deploy
- **Frontend**: Netlify/Vercel (add `_redirects` for SPA)
- **Backend**: Fly.io/Render/Heroku (optional; can be omitted if front-end hits Worker directly)
- **Worker**: Cloudflare (already running)

## Zip
Running `npm run zip` creates `/mnt/data/seoscribe-starter.zip` (download link provided in chat).
