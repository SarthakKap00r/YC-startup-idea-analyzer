# Founder Lens — YC Startup Analyzer

Score your startup across 8 YC evaluation dimensions. Captures emails via Supabase, tracks events via GA4, proxies Claude API via Vercel serverless.

---

## Deploy in 5 steps (~15 minutes)

### 1. Supabase — email capture (free)

1. Go to https://supabase.com → New project
2. Open **SQL Editor** and run:
   ```sql
   create table waitlist (
     id uuid default gen_random_uuid() primary key,
     email text unique not null,
     created_at timestamptz default now()
   );
   ```
3. Go to **Settings → API** → copy `Project URL` and `anon public` key

### 2. GA4 — analytics (free)

1. Go to https://analytics.google.com → Create property
2. Add a **Web** data stream → copy the **Measurement ID** (G-XXXXXXXXXX)

### 3. Anthropic API key (free $5 credit on signup)

1. Go to https://console.anthropic.com → API Keys → Create key
2. Copy the key (starts with `sk-ant-`)

### 4. Vercel — deploy (free)

1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → import your repo
3. Add these **Environment Variables** in Vercel project settings:
   ```
   ANTHROPIC_API_KEY     = sk-ant-...
   VITE_SUPABASE_URL     = https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY = eyJ...
   VITE_GA4_ID           = G-XXXXXXXXXX
   ```
4. Click **Deploy** → done. Vercel gives you a free `.vercel.app` URL.

### 5. Local dev

```bash
cp .env.example .env.local   # fill in your values
npm install
npm run dev                   # http://localhost:5173
```

---

## Architecture

```
Browser → Vercel (React SPA)
       → /api/analyze (Vercel serverless) → Anthropic API
       → Supabase (email capture)
       → GA4 (analytics)
```

The API key never touches the browser — it lives only in Vercel's environment.

---

## Tracked GA4 Events

| Event | When |
|---|---|
| `page_view` | App loads |
| `email_submitted` | User enters email |
| `analysis_started` | Form submitted |
| `analysis_complete` | Results rendered |
| `analysis_error` | API call fails |
| `dimension_clicked` | Tab switched |
| `analyze_another` | Reset button clicked |

---

## Supabase: view collected emails

Go to **Table Editor → waitlist** in your Supabase dashboard. Export as CSV anytime.
