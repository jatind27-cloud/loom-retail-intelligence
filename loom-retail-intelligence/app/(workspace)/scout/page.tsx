"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  Globe,
  RefreshCw,
  Boxes,
  Radar,
  ScanLine,
  TrendingUp,
} from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SCOUT_ASSORTMENT,
  SCOUT_COVERAGE,
  SCOUT_FORECAST_IMPACT,
  SCOUT_OSA,
  SCOUT_OSA_SITES,
  SCOUT_OSA_STYLES,
  SCOUT_PRICE_HISTORY,
  SCOUT_SITES,
} from "@/data/loom";
import { cn } from "@/lib/utils";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function osaColor(v: number) {
  // Low availability = high demand overflow = hotter
  if (v <= 30) return "#D63649";
  if (v <= 50) return "#E8743B";
  if (v <= 70) return "#C98A00";
  return "#12A150";
}

export default function ScoutPage() {
  const [crawling, setCrawling] = React.useState(false);
  const [lastCrawl, setLastCrawl] = React.useState(SCOUT_COVERAGE.lastCrawl);
  const [activeStyle, setActiveStyle] = React.useState<string | null>("Olive cargo co-ord set");

  function runCrawl() {
    if (crawling) return;
    setCrawling(true);
    setTimeout(() => {
      setCrawling(false);
      setLastCrawl("just now");
    }, 2200);
  }

  const cov = [
    { icon: Globe, label: "Sites monitored", value: SCOUT_COVERAGE.sites.toString(), sub: "marketplaces + brand sites" },
    { icon: Boxes, label: "Competitor SKUs tracked", value: SCOUT_COVERAGE.skusTracked.toLocaleString("en-IN"), sub: `${SCOUT_COVERAGE.categories} categories` },
    { icon: ScanLine, label: "Crawl health", value: `${SCOUT_COVERAGE.crawlHealth}%`, sub: `refresh every ${SCOUT_COVERAGE.refreshHrs}h` },
    { icon: RefreshCw, label: "Last crawl", value: lastCrawl, sub: "price · assortment · OSA" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Competitor Scout"
        title="Forecast off the whole market, not just your own four walls"
        subtitle="Loom crawls competitor sites for new designs, prices and size-level availability. A rival's stock-out is demand heading your way — Scout catches it and lifts your forecast before your own POS ever sees it."
        right={
          <Button size="sm" onClick={runCrawl} disabled={crawling} className={cn(crawling && "opacity-90")}>
            <RefreshCw className={cn("h-3.5 w-3.5", crawling && "animate-spin")} />
            {crawling ? "Crawling…" : "Run crawl"}
          </Button>
        }
      />

      {/* Coverage strip */}
      <div className="relative grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cov.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="label-xs">{c.label}</span>
                <Icon className="h-3.5 w-3.5 text-brand/70" />
              </div>
              <div className="mt-2 font-display text-[20px] font-semibold tracking-tight text-ink">{c.value}</div>
              <div className="mt-0.5 text-[11px] text-muted/65">{c.sub}</div>
            </motion.div>
          );
        })}
        <AnimatePresence>
          {crawling && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
            >
              <motion.div
                initial={{ x: "-30%" }}
                animate={{ x: "130%" }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                className="h-full w-1/3 bg-gradient-to-r from-transparent via-brand/10 to-transparent"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Forecast impact — the money shot */}
      <div className="mt-4">
        <Panel
          title="How Scout moved your forecast this week"
          desc="Web-scraped signals translated into forecast adjustments and buys. Apply to send them into Demand Planning."
          right={
            <Link href="/flow">
              <Button variant="outline" size="sm">
                Open in Demand Planning <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          }
          pad={false}
        >
          <div className="divide-y divide-black/[0.06]">
            {SCOUT_FORECAST_IMPACT.map((f, i) => (
              <div key={i} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5">
                <div className="min-w-[180px] flex-1">
                  <div className="text-[13px] font-semibold text-ink">{f.style}</div>
                  <div className="text-[11.5px] text-muted/75">{f.signal}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 rounded-md px-2 py-1 text-[13px] font-bold num",
                      f.tone === "up" ? "bg-good/10 text-good" : "bg-danger/10 text-danger"
                    )}
                  >
                    {f.tone === "up" ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                    {f.adj > 0 ? "+" : ""}{f.adj}%
                  </span>
                  <span className="hidden text-[11px] text-muted/60 sm:inline">forecast</span>
                </div>
                <div className="w-[120px] text-[11px]">
                  <span className="font-mono text-muted">{f.unit}</span>
                </div>
                <div className="min-w-[130px]">
                  <span className="text-[12px] font-semibold text-ink">{f.action}</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        {/* OSA heatmap */}
        <Panel
          className="lg:col-span-3"
          title="Competitor on-shelf availability"
          desc="Share of sizes in stock on rival PDPs. Red = they're selling out — demand is overflowing to you."
        >
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-1">
              <thead>
                <tr>
                  <th className="w-[130px]" />
                  {SCOUT_OSA_SITES.map((s) => (
                    <th key={s} className="pb-1 text-center text-[10px] font-semibold uppercase tracking-wide text-muted/60">{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SCOUT_OSA_STYLES.map((style, ri) => (
                  <tr
                    key={style}
                    onMouseEnter={() => setActiveStyle(style)}
                    className={cn("transition-opacity", activeStyle && activeStyle !== style && "opacity-55")}
                  >
                    <td className="pr-2 text-right text-[11px] font-medium text-ink">{style}</td>
                    {SCOUT_OSA[ri].map((v, ci) => (
                      <td key={ci} className="p-0">
                        <div
                          className="grid h-8 place-items-center rounded text-[10.5px] font-semibold text-white"
                          style={{ background: osaColor(v) }}
                          title={`${v}% in stock`}
                        >
                          {v}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-center gap-3 text-[10px] text-muted/70">
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded" style={{ background: "#D63649" }} /> Selling out</span>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded" style={{ background: "#C98A00" }} /> Tight</span>
            <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded" style={{ background: "#12A150" }} /> Well stocked</span>
            <span className="ml-auto flex items-center gap-1 font-medium text-brand"><Radar className="h-3 w-3" /> Low availability → forecast lift</span>
          </div>
        </Panel>

        {/* Price tracker */}
        <Panel className="lg:col-span-2" title="Price & markdown tracking" desc="Olive cargo co-ord across rivals vs. our price.">
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SCOUT_PRICE_HISTORY} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,27,45,0.06)" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} domain={[2600, 4100]} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid rgba(15,27,45,0.1)" }} formatter={(v: number) => inr(v)} />
                <Line type="monotone" dataKey="zara" stroke="#5B6675" strokeWidth={1.6} dot={false} name="Zara" />
                <Line type="monotone" dataKey="hm" stroke="#C98A00" strokeWidth={1.6} dot={false} name="H&M" />
                <Line type="monotone" dataKey="myntra" stroke="#0E9F97" strokeWidth={1.6} dot={false} name="Myntra" />
                <Line type="monotone" dataKey="ours" stroke="#2F5BEA" strokeWidth={2.6} dot={false} name="Ours" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-muted/70">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-brand" /> Ours (holding)</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-[#5B6675]" /> Zara</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-warn" /> H&amp;M</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-signal" /> Myntra</span>
          </div>
          <p className="mt-2 rounded-lg bg-surface/70 px-3 py-2 text-[11px] text-muted">
            Rivals are discounting into the season while we hold price — a margin edge Scout flags automatically.
          </p>
        </Panel>
      </div>

      {/* Assortment grid */}
      <div className="mt-4">
        <Panel title="New competitor drops detected" desc="Styles that appeared on rival sites in the last 14 days, matched to our catalogue.">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-black/[0.06] text-left text-[10px] uppercase tracking-wide text-muted/60">
                  <th className="pb-2 font-semibold">Detected style</th>
                  <th className="pb-2 font-semibold">Competitor</th>
                  <th className="pb-2 font-semibold">Their price</th>
                  <th className="pb-2 font-semibold">Ours</th>
                  <th className="pb-2 font-semibold">Their OSA</th>
                  <th className="pb-2 font-semibold">Overflow</th>
                  <th className="pb-2 font-semibold">Matched SKU</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {SCOUT_ASSORTMENT.map((a) => (
                  <tr key={a.style}>
                    <td className="py-2.5 font-semibold text-ink">{a.style}</td>
                    <td className="py-2.5 text-muted">{a.comp}</td>
                    <td className="py-2.5 num text-muted">{inr(a.theirPrice)}{a.disc > 0 && <span className="ml-1 text-[10px] text-danger">−{a.disc}%</span>}</td>
                    <td className="py-2.5 num text-muted">{inr(a.ourPrice)}</td>
                    <td className="py-2.5"><span className="num font-semibold" style={{ color: osaColor(a.osa) }}>{a.osa}%</span></td>
                    <td className="py-2.5">
                      <span className={cn("num inline-flex items-center gap-0.5 font-semibold", a.overflow > 0 ? "text-good" : "text-muted")}>
                        {a.overflow > 0 ? <TrendingUp className="h-3 w-3" /> : null}
                        {a.overflow > 0 ? "+" : ""}{a.overflow}%
                      </span>
                    </td>
                    <td className="py-2.5 font-mono text-[11px] text-muted">{a.match}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      {/* Sites */}
      <div className="mt-4">
        <Panel title="Crawl sources" desc="Sites in rotation and their refresh cadence." pad={false}>
          <div className="grid gap-px bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-4">
            {SCOUT_SITES.map((s) => (
              <div key={s.name} className="flex items-center justify-between bg-white px-4 py-3">
                <div>
                  <div className="text-[12.5px] font-semibold text-ink">{s.name}</div>
                  <div className="text-[10.5px] text-muted/65">{s.skus.toLocaleString("en-IN")} SKUs · {s.freq}</div>
                </div>
                <span className={cn("h-2 w-2 rounded-full", s.status === "ok" ? "bg-good" : "bg-warn")} title={s.status} />
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Footnote>
        Demo data. Competitor names, prices and availability are illustrative. In production, crawling respects each
        site&rsquo;s terms and robots directives, uses licensed feeds where required, and stores only aggregate market signals.
      </Footnote>
    </div>
  );
}
