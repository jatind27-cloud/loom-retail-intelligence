# Loom — Demand Planning & Retail Intelligence

Interactive demo of **Loom**, a demand-planning and retail-intelligence workspace for a
fashion retailer. Built as a high-fidelity, click-through product mockup — no backend, no
database, no keys. Every figure is illustrative and internally consistent.

## The workspace

| Route | Screen | What it does |
|-------|--------|--------------|
| `/` | Landing | Product overview and entry point |
| `/dashboard` | Overview | Planner cockpit: KPIs, network demand-health map, decision queue |
| `/flow` | Demand Planning | SKU-store forecasts, reorder engine, live markdown/stock-out trade-off |
| `/signal` | Market Signals | Ranked trend signals across social, search, licensed feeds and the floor |
| `/scout` | Competitor Scout | Web-scraped competitor pricing, assortment and OSA → forecast lift |
| `/floor` | Store Ops | Associate stock lookup, transfers and demand-miss capture |
| `/fit` | Fit & Returns | Size-and-fit recommender that reduces returns |
| `/performance` | Model Reporting | Model accuracy, drift, feature importance and adoption |
| `/financial` | Business Impact | Revenue/EBITDA bridges, cash J-curve, allocation, scenarios |

**Competitor Scout** is the differentiator: it crawls rival sites for designs, prices and
size-level availability, then turns a competitor stock-out into a demand-overflow signal that
raises your forecast and flags a reorder — before your own POS would ever show it.

## Stack

Next.js 15 (App Router, static export) · React 19 · TypeScript · Tailwind CSS · Framer Motion ·
Recharts · Lucide. Fonts: Archivo (display), Inter (UI), IBM Plex Mono (data).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy (Vercel)

Push to GitHub and import at vercel.com/new. Framework auto-detects as Next.js. No environment
variables. `.npmrc` pins `legacy-peer-deps=true` for the React 19 peer ranges.

## Notes

- All data lives in `data/loom.ts` — one file to edit if figures change.
- Revenue bridge ties to ₹6,440 Cr; EBITDA to ₹833 Cr run-rate; investment sums to the ₹200 Cr cap.
- Demo only. Competitor names, prices and availability are illustrative; production crawling
  respects site terms, robots directives and licensed feeds.
