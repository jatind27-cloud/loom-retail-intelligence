// Loom — demand planning & retail intelligence
// Static demo data. Every figure is illustrative and internally consistent.

export const HEADLINE = {
  mape: 11.2,          // forecast error, current
  mapeLegacy: 23.6,    // forecast error, legacy baseline
  sellThrough: 72,     // full-price sell-through %
  sellThroughBase: 58,
  markdownCut: 31,     // % reduction in end-of-season markdowns
  returnRate: 15.5,    // blended return rate %
  returnRateBase: 18.4,
  fillRate: 96.4,      // service level / in-stock %
  skusLive: 8000,
  storesLive: 200,
  modelsLive: 41,
  valueDelivered: 301, // ₹ Cr / yr run-rate uplift attributed to the platform
};

// Category & sub-brand health for the Overview cockpit
export const CATEGORIES = [
  { name: "SpeedStyle", share: 35, revenue: 1960, sellThrough: 74, returns: 21, mape: 10.4, cover: 6.2, trend: [58, 61, 63, 66, 69, 72, 74], action: "3 reorders due", tone: "good" },
  { name: "UrbanEdge", share: 30, revenue: 1680, sellThrough: 70, returns: 15, mape: 9.8, cover: 7.4, trend: [61, 62, 64, 66, 67, 69, 70], action: "On plan", tone: "good" },
  { name: "Maison Luxe", share: 15, revenue: 840, sellThrough: 68, returns: 8, mape: 12.1, cover: 9.1, trend: [60, 62, 63, 64, 66, 67, 68], action: "Overstock watch", tone: "warn" },
  { name: "EcoWeave", share: 12, revenue: 672, sellThrough: 66, returns: 12, mape: 12.8, cover: 8.0, trend: [55, 58, 60, 62, 63, 65, 66], action: "On plan", tone: "good" },
  { name: "ThreadBasics", share: 8, revenue: 448, sellThrough: 63, returns: 18, mape: 14.2, cover: 4.1, trend: [52, 54, 57, 58, 60, 62, 63], action: "Stock-out risk", tone: "bad" },
];

// Planner decision queue (Overview)
export const DECISIONS = [
  { level: "action", title: "Reorder window closing — olive cargo co-ord", body: "Competitor OOS + rising search. Loom raised forecast +18%. Reorder 2,400 units before Fri.", module: "Scout → Flow", time: "12 min", href: "/flow" },
  { level: "action", title: "Trend response due — pistachio utility", body: "Signal strength 0.87 across 3 sources. Launch window closes in 34 hrs.", module: "Market Signals", time: "1 hr", href: "/signal" },
  { level: "warn", title: "Stock-out risk — ThreadBasics tees", body: "Weeks-of-cover at 4.1 vs 6.0 target across North & West. Suggest inter-store transfer.", module: "Store Ops", time: "2 hrs", href: "/floor" },
  { level: "info", title: "Overstock watch — Maison Luxe outerwear", body: "Sell-through tracking 4 pts under plan. Markdown recommended in 2 weeks if flat.", module: "Demand Planning", time: "5 hrs", href: "/flow" },
];

// Regional network for the Overview map. status: healthy | watch | risk
export const CLUSTERS = [
  { name: "North & NCR", stores: 62, x: 34, y: 26, cover: 6.4, fill: 97, status: "healthy" },
  { name: "West", stores: 54, x: 24, y: 48, cover: 6.1, fill: 96, status: "healthy" },
  { name: "South", stores: 48, x: 33, y: 72, cover: 5.2, fill: 94, status: "watch" },
  { name: "East", stores: 36, x: 47, y: 44, cover: 4.6, fill: 92, status: "watch" },
  { name: "Metro flagship", stores: 14, x: 62, y: 22, cover: 7.8, fill: 98, status: "healthy" },
  { name: "Tier-2 expansion", stores: 12, x: 82, y: 30, cover: 3.9, fill: 89, status: "risk" },
];

// Network demand vs plan (Overview mini-chart)
export const NETWORK_DEMAND = [
  { week: "W1", plan: 100, actual: 104 },
  { week: "W2", plan: 118, actual: 122 },
  { week: "W3", plan: 150, actual: 158 },
  { week: "W4", plan: 196, actual: 202 },
  { week: "W5", plan: 250, actual: 259 },
  { week: "W6", plan: 246, actual: 251 },
  { week: "W7", plan: 200, actual: 203 },
  { week: "W8", plan: 150, actual: 152 },
];

export const ADOPTION = [
  { month: "M3", adoption: 22, models: 6 },
  { month: "M6", adoption: 41, models: 14 },
  { month: "M9", adoption: 63, models: 23 },
  { month: "M12", adoption: 74, models: 31 },
  { month: "M15", adoption: 82, models: 41 },
];

// ---------- Market Signals ----------
export const SIGNALS = [
  { source: "Instagram / Reels", metric: "+412%", label: "'pistachio utility' mentions, 9 days", weight: 0.34, trend: [12, 18, 26, 41, 66, 98, 142, 189, 233] },
  { source: "Search volume · India", metric: "+228%", label: "'olive cargo co-ord set' queries", weight: 0.26, trend: [30, 34, 41, 52, 68, 84, 96, 112, 128] },
  { source: "Licensed trend feed", metric: "Tier 1", label: "Stylumia + EDITED corroboration", weight: 0.22, trend: [20, 24, 30, 38, 47, 58, 71, 83, 94] },
  { source: "Weather · North India", metric: "−4.2°C", label: "Early cool spell, 11 cities", weight: 0.10, trend: [60, 58, 55, 50, 46, 41, 38, 34, 30] },
  { source: "Floor demand-miss", metric: "1,284", label: "Captured in-store, 14 days", weight: 0.08, trend: [40, 55, 70, 96, 128, 168, 214, 260, 318] },
];

export const LAUNCH_STAGES = [
  { stage: "Trend scan", asIs: 3, toBe: 0.5, lever: "AI · Signal" },
  { stage: "Concept & design", asIs: 2, toBe: 1.5, lever: "Partly AI" },
  { stage: "Physical sampling", asIs: 4, toBe: 1.5, lever: "Process · 3D" },
  { stage: "Sequential approvals", asIs: 3, toBe: 0.5, lever: "Fast-track" },
  { stage: "Production commit", asIs: 2, toBe: 2.0, lever: "No change" },
];

// ---------- Competitor Scout (web intelligence) ----------
export const SCOUT_COVERAGE = {
  sites: 14,
  skusTracked: 42800,
  categories: 9,
  lastCrawl: "22 min ago",
  crawlHealth: 98.6,
  refreshHrs: 6,
};

export const SCOUT_SITES = [
  { name: "Zara", skus: 8400, freq: "6h", status: "ok" },
  { name: "H&M", skus: 7600, freq: "6h", status: "ok" },
  { name: "Myntra", skus: 9200, freq: "3h", status: "ok" },
  { name: "Ajio", skus: 6100, freq: "6h", status: "ok" },
  { name: "Uniqlo", skus: 3800, freq: "12h", status: "ok" },
  { name: "Nykaa Fashion", skus: 4300, freq: "6h", status: "throttled" },
  { name: "Max Fashion", skus: 3400, freq: "12h", status: "ok" },
];

// New competitor launches detected. gap = our price − their price (₹)
export const SCOUT_ASSORTMENT = [
  { style: "Olive cargo co-ord set", comp: "Zara", theirPrice: 3990, ourPrice: 3499, disc: 0, launched: "4 days ago", osa: 21, overflow: 18, match: "SS-2210-A", tone: "hot" },
  { style: "Pistachio utility shirt", comp: "H&M", theirPrice: 1799, ourPrice: 1699, disc: 0, launched: "6 days ago", osa: 44, overflow: 12, match: "SS-4471-B", tone: "hot" },
  { style: "Wide-leg linen trouser", comp: "Myntra", theirPrice: 2299, ourPrice: 1999, disc: 20, launched: "9 days ago", osa: 78, overflow: 4, match: "UE-5540-L", tone: "warm" },
  { style: "Cropped denim jacket", comp: "Ajio", theirPrice: 2799, ourPrice: 2999, disc: 30, launched: "12 days ago", osa: 88, overflow: -6, match: "UE-8890-K", tone: "cool" },
  { style: "Ribbed knit tank", comp: "Uniqlo", theirPrice: 999, ourPrice: 899, disc: 0, launched: "3 days ago", osa: 66, overflow: 7, match: "TB-1120-A", tone: "warm" },
];

// Competitor on-shelf availability heatmap (% of sizes in stock). Low = demand overflow.
export const SCOUT_OSA_STYLES = ["Olive cargo", "Pistachio shirt", "Linen trouser", "Denim jacket", "Knit tank", "Basics tee"];
export const SCOUT_OSA_SITES = ["Zara", "H&M", "Myntra", "Ajio", "Uniqlo"];
export const SCOUT_OSA: number[][] = [
  [21, 34, 40, 55, 62],
  [44, 30, 58, 61, 70],
  [78, 72, 66, 74, 80],
  [88, 84, 90, 82, 86],
  [66, 58, 62, 70, 54],
  [92, 90, 94, 88, 91],
];

// Price/markdown history for a tracked style across competitors (₹)
export const SCOUT_PRICE_HISTORY = [
  { week: "W1", zara: 3990, hm: 3499, myntra: 3799, ours: 3499 },
  { week: "W2", zara: 3990, hm: 3499, myntra: 3799, ours: 3499 },
  { week: "W3", zara: 3990, hm: 3149, myntra: 3799, ours: 3499 },
  { week: "W4", zara: 3591, hm: 3149, myntra: 3419, ours: 3499 },
  { week: "W5", zara: 3591, hm: 2799, myntra: 3419, ours: 3499 },
  { week: "W6", zara: 3192, hm: 2799, myntra: 3039, ours: 3499 },
];

// How Scout has moved the forecast (feed into Flow)
export const SCOUT_FORECAST_IMPACT = [
  { style: "Olive cargo co-ord", signal: "Competitor OSA 21% + price holding firm", adj: +18, unit: "SS-2210-A", action: "Reorder 2,400", tone: "up" },
  { style: "Pistachio utility shirt", signal: "New drop across 2 sites, low discount", adj: +12, unit: "SS-4471-B", action: "Raise buy 1,100", tone: "up" },
  { style: "Cropped denim jacket", signal: "Competitor 30% markdown, high OSA", adj: -9, unit: "UE-8890-K", action: "Hold reorder", tone: "down" },
  { style: "Ribbed knit tank", signal: "Fast external sell-through, thin stock", adj: +7, unit: "TB-1120-A", action: "Watch", tone: "up" },
];

// ---------- Demand Planning (Flow) ----------
export const FORECAST_SERIES = [
  { week: "W1", actual: 100, legacy: 128, loom: 104 },
  { week: "W2", actual: 118, legacy: 140, loom: 122 },
  { week: "W3", actual: 152, legacy: 148, loom: 158 },
  { week: "W4", actual: 210, legacy: 156, loom: 202 },
  { week: "W5", actual: 268, legacy: 162, loom: 259 },
  { week: "W6", actual: 244, legacy: 168, loom: 251 },
  { week: "W7", actual: 196, legacy: 174, loom: 203 },
  { week: "W8", actual: 148, legacy: 180, loom: 152 },
];

export const HEATMAP_REGIONS = ["North", "West", "South", "East", "Metro NCR", "Tier-2"];
export const HEATMAP_CATEGORIES = ["Co-ord sets", "Linen shirts", "Denim", "Knitwear", "Outerwear", "Basics"];
export const HEATMAP: number[][] = [
  [92, 74, 58, 40, 22, 66],
  [88, 80, 62, 36, 28, 70],
  [96, 84, 44, 30, 14, 60],
  [70, 66, 52, 48, 40, 58],
  [98, 90, 60, 26, 10, 55],
  [64, 58, 70, 62, 52, 74],
];

// ---------- Store Ops (Floor) ----------
export const STORE_STOCK = [
  { sku: "SS-4471-B", name: "Oversized linen shirt · Sand", size: "M", store: 0, dc: 34, nearby: "Ambience Gurgaon · 6", eta: "Same day", alt: "SS-4471-C · Ecru, size M · in store" },
  { sku: "SS-2210-A", name: "Pistachio utility co-ord", size: "L", store: 3, dc: 112, nearby: "Select Citywalk · 11", eta: "Same day", alt: "SS-2210-A · size XL · 2 in store" },
  { sku: "UE-8890-K", name: "Cotton twill cargo", size: "32", store: 0, dc: 8, nearby: "DLF Promenade · 4", eta: "48 hrs", alt: "UE-8890-K · size 34 · 5 in store" },
];

export const FLOOR_METRICS = [
  { label: "Lookup time", before: "4.5 min", after: "18 sec", delta: "−93%" },
  { label: "Selling time / shift", before: "3.1 hrs", after: "5.0 hrs", delta: "+1.9 hrs" },
  { label: "Demand-miss capture", before: "—", after: "1,284 / 14d", delta: "new signal" },
  { label: "Daily active use", before: "—", after: "84%", delta: "target 80%" },
];

// ---------- Fit & Returns ----------
export const FIT_METRICS = [
  { label: "First-time fit accuracy", before: 58, after: 72, unit: "%" },
  { label: "Blended return rate", before: 18.4, after: 15.5, unit: "%" },
  { label: "SpeedStyle return rate", before: 28, after: 21, unit: "%" },
  { label: "SpeedStyle NPS", before: 35, after: 48, unit: "" },
];

// ---------- Model Reporting (Performance) ----------
export const MODELS = [
  { name: "Attribute demand forecast", module: "Flow", metric: "MAPE", value: 11.2, target: 12.0, better: "low", drift: "stable", adoption: 88, tone: "good" },
  { name: "Reorder & allocation", module: "Flow", metric: "Fill rate", value: 96.4, target: 95.0, better: "high", drift: "stable", adoption: 82, tone: "good" },
  { name: "Trend-signal ranker", module: "Signal", metric: "Precision@10", value: 0.79, target: 0.72, better: "high", drift: "improving", adoption: 74, tone: "good" },
  { name: "Competitor overflow model", module: "Scout", metric: "Hit rate", value: 0.68, target: 0.65, better: "high", drift: "watch", adoption: 61, tone: "warn" },
  { name: "Size & fit recommender", module: "Fit", metric: "Fit accuracy", value: 72, target: 70, better: "high", drift: "stable", adoption: 69, tone: "good" },
  { name: "Markdown optimiser", module: "Flow", metric: "Recovery", value: 30, target: 28, better: "high", drift: "improving", adoption: 58, tone: "good" },
];

export const MODEL_ACCURACY_TREND = [
  { month: "M3", loom: 19.1, legacy: 23.6 },
  { month: "M6", loom: 16.2, legacy: 23.6 },
  { month: "M9", loom: 14.0, legacy: 23.6 },
  { month: "M12", loom: 12.3, legacy: 23.6 },
  { month: "M15", loom: 11.2, legacy: 23.6 },
];

export const FEATURE_IMPORTANCE = [
  { feature: "Trailing 8-wk sell-through", weight: 0.24 },
  { feature: "Competitor OSA (Scout)", weight: 0.19 },
  { feature: "Search & social signal", weight: 0.16 },
  { feature: "Attribute similarity", weight: 0.13 },
  { feature: "Weather / seasonality", weight: 0.11 },
  { feature: "Price & markdown position", weight: 0.10 },
  { feature: "Store cluster & footfall", weight: 0.07 },
];

// ---------- Business Impact (Financial) ----------
export const REVENUE_BRIDGE = [
  { label: "FY24", value: 5600, type: "total" },
  { label: "Offline +2.5%", value: 91, type: "market" },
  { label: "Digital +12%", value: 235, type: "market" },
  { label: "Demand Planning", value: 210, type: "self" },
  { label: "Signals + Scout", value: 84, type: "self" },
  { label: "Store Ops", value: 73, type: "self" },
  { label: "Fit & Returns", value: 99, type: "self" },
  { label: "Loyalty & CRM", value: 72, type: "self" },
  { label: "New markets", value: 49, type: "self" },
  { label: "SKU rationalisation", value: -73, type: "drag" },
  { label: "FY25", value: 6440, type: "total" },
];

export const EBITDA_BRIDGE = [
  { label: "FY24 · 9.5%", value: 532, type: "total" },
  { label: "Contribution @25%", value: 159, type: "self" },
  { label: "Fewer markdowns", value: 114, type: "self" },
  { label: "Response premium", value: -57, type: "drag" },
  { label: "Fewer returns", value: 100, type: "self" },
  { label: "Service cost", value: 22, type: "self" },
  { label: "Lower attrition", value: 36, type: "self" },
  { label: "Avoided hiring", value: 49, type: "self" },
  { label: "Platform opex", value: -80, type: "drag" },
  { label: "Licence & compute", value: -42, type: "drag" },
  { label: "Run-rate · 12.9%", value: 833, type: "total" },
];

export const CASH_CURVE = [
  { month: "M0", cash: -20 },
  { month: "M3", cash: -78 },
  { month: "M6", cash: -128 },
  { month: "M9", cash: -142 },
  { month: "M12", cash: -82 },
  { month: "M15", cash: 0 },
  { month: "M18", cash: 96 },
  { month: "M24", cash: 330 },
  { month: "M30", cash: 565 },
  { month: "M36", cash: 800 },
];

export const INVESTMENT = [
  { item: "Data foundation", value: 46, note: "Lakehouse, CDP, attribute taxonomy, reason-code standard" },
  { item: "Demand Planning", value: 38, note: "Attribute-level forecasting, allocation, reorder engine" },
  { item: "Store Ops", value: 30, note: "Associate app across 200 stores, demand-miss capture" },
  { item: "Signals + Scout", value: 22, note: "Licensed trend feeds and competitor web crawling" },
  { item: "Model reporting & MLOps", value: 20, note: "Registry, monitoring, drift & accuracy dashboards" },
  { item: "Fit & Care", value: 18, note: "Size and fit engine, Tier-1 query deflection" },
  { item: "Governance & assurance", value: 14, note: "Model registry, DPIA, disclosure, audit trail" },
  { item: "Change & adoption", value: 8, note: "Enablement across planning and store teams" },
  { item: "Contingency", value: 4, note: "Held against the ₹200 Cr cap" },
];

export const SCENARIOS = [
  { metric: "Revenue growth", conservative: "+12.0%", base: "+15.0%", aggressive: "+17.0%" },
  { metric: "Run-rate EBITDA", conservative: "12.3%", base: "12.9%", aggressive: "13.6%" },
  { metric: "EBITDA (₹ Cr)", conservative: "791", base: "833", aggressive: "875" },
  { metric: "Cash break-even", conservative: "Month 18", base: "Month 15", aggressive: "Month 12" },
  { metric: "Forecast error (MAPE)", conservative: "13.0%", base: "11.2%", aggressive: "10.4%" },
  { metric: "Model adoption", conservative: "70%", base: "82%", aggressive: "90%" },
];
