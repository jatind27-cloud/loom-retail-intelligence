"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Gauge,
  PackageCheck,
  Percent,
  RotateCcw,
  TriangleAlert,
} from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Panel, StatCard } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORIES, CLUSTERS, DECISIONS, HEADLINE, NETWORK_DEMAND } from "@/data/loom";
import { cn } from "@/lib/utils";

const statusTone: Record<string, { dot: string; ring: string; label: string }> = {
  healthy: { dot: "#12A150", ring: "rgba(18,161,80,0.25)", label: "Healthy" },
  watch: { dot: "#C98A00", ring: "rgba(201,138,0,0.25)", label: "Watch" },
  risk: { dot: "#D63649", ring: "rgba(214,54,73,0.25)", label: "At risk" },
};

const decisionTone: Record<string, string> = {
  action: "#2F5BEA",
  warn: "#C98A00",
  info: "#5B6675",
};

function Spark({ data, color = "#2F5BEA" }: { data: number[]; color?: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 24 - 2}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 28" className="h-7 w-24" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DashboardPage() {
  const [selected, setSelected] = React.useState<string | null>("North & NCR");
  const cluster = CLUSTERS.find((c) => c.name === selected);

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Your plan, the market, and today's decisions"
        subtitle="A live read across 8,000 SKUs and 200 stores — where demand is moving, what needs a buy, and where stock is at risk."
        right={
          <>
            <Badge variant="neutral">AW&rsquo;26 · week 6</Badge>
            <Link href="/flow">
              <Button variant="outline" size="sm">
                Open demand planning <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard label="Forecast error (MAPE)" value={HEADLINE.mape} suffix="%" decimals={1} delta="−12.4 pts" deltaTone="up" sub={`from ${HEADLINE.mapeLegacy}% on legacy`} icon={Gauge} index={0} accent />
        <StatCard label="Full-price sell-through" value={HEADLINE.sellThrough} suffix="%" delta="+14 pts" sub={`from ${HEADLINE.sellThroughBase}% baseline`} icon={Percent} index={1} />
        <StatCard label="In-stock / fill rate" value={HEADLINE.fillRate} suffix="%" decimals={1} delta="on target" deltaTone="flat" sub="service level across network" icon={PackageCheck} index={2} />
        <StatCard label="Return rate" value={HEADLINE.returnRate} suffix="%" decimals={1} delta="−2.9 pts" sub={`from ${HEADLINE.returnRateBase}% · sizing guidance`} icon={RotateCcw} index={3} />
        <StatCard label="Markdown reduction" value={HEADLINE.markdownCut} suffix="%" delta="less unsold" sub="fuller-price sell-out" icon={Boxes} index={4} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Network map */}
        <Panel
          className="lg:col-span-2"
          title="Network demand health"
          desc="200 stores across six clusters. Colour shows weeks-of-cover against target."
          right={cluster && <Badge variant="neutral">{cluster.stores} stores</Badge>}
        >
          <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-black/[0.06] bg-surface grid-paper">
              {CLUSTERS.map((c) => {
                const t = statusTone[c.status];
                const active = c.name === selected;
                return (
                  <button
                    key={c.name}
                    onClick={() => setSelected(c.name)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${c.x}%`, top: `${c.y}%` }}
                    aria-label={c.name}
                  >
                    {active && (
                      <span
                        className="absolute inset-0 -z-10 animate-pulseRing rounded-full"
                        style={{ background: t.ring }}
                      />
                    )}
                    <span
                      className={cn(
                        "block rounded-full ring-2 transition-all",
                        active ? "h-4 w-4" : "h-3 w-3"
                      )}
                      style={{ background: t.dot, boxShadow: `0 0 0 3px ${t.ring}` }}
                    />
                  </button>
                );
              })}
              <div className="absolute bottom-2 left-2 flex gap-3 rounded-md bg-white/85 px-2.5 py-1.5 text-[10px] backdrop-blur">
                {Object.entries(statusTone).map(([k, v]) => (
                  <span key={k} className="flex items-center gap-1 text-muted">
                    <span className="h-2 w-2 rounded-full" style={{ background: v.dot }} /> {v.label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              {cluster && (
                <motion.div key={cluster.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: statusTone[cluster.status].dot }} />
                    <span className="font-display text-[15px] font-semibold text-ink">{cluster.name}</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    <Row label="Stores" value={`${cluster.stores}`} />
                    <Row label="Weeks of cover" value={`${cluster.cover.toFixed(1)} wks`} tone={cluster.status === "risk" ? "bad" : cluster.status === "watch" ? "warn" : "good"} />
                    <Row label="In-stock" value={`${cluster.fill}%`} tone={cluster.fill >= 95 ? "good" : "warn"} />
                    <Row label="Status" value={statusTone[cluster.status].label} />
                  </div>
                  {cluster.status !== "healthy" && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-warn/25 bg-warn/[0.06] px-3 py-2 text-[11px] text-muted">
                      <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" />
                      Cover below target — review replenishment for this cluster in Demand Planning.
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </Panel>

        {/* Decision queue */}
        <Panel title="Needs your decision" desc="Ranked by closing window." pad={false}>
          <div className="divide-y divide-black/[0.06]">
            {DECISIONS.map((d, i) => (
              <Link key={i} href={d.href} className="block px-5 py-3 transition-colors hover:bg-surface/60">
                <div className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: decisionTone[d.level] }} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[12.5px] font-semibold text-ink">{d.title}</span>
                      <span className="shrink-0 text-[10px] text-muted/55">{d.time}</span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-muted/80">{d.body}</p>
                    <span className="mt-1 inline-block text-[10px] font-semibold uppercase tracking-wide text-brand">{d.module}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Category health */}
        <Panel className="lg:col-span-2" title="Category & brand health" desc="Sell-through, returns and forecast error by sub-brand.">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-black/[0.06] text-left text-[10px] uppercase tracking-wide text-muted/60">
                  <th className="pb-2 font-semibold">Brand</th>
                  <th className="pb-2 font-semibold">Share</th>
                  <th className="pb-2 font-semibold">Sell-through</th>
                  <th className="pb-2 font-semibold">Returns</th>
                  <th className="pb-2 font-semibold">MAPE</th>
                  <th className="pb-2 font-semibold">Trend</th>
                  <th className="pb-2 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {CATEGORIES.map((b) => (
                  <tr key={b.name} className="group">
                    <td className="py-2.5 font-semibold text-ink">{b.name}</td>
                    <td className="py-2.5 num text-muted">{b.share}%</td>
                    <td className="py-2.5 num text-muted">{b.sellThrough}%</td>
                    <td className="py-2.5 num text-muted">{b.returns}%</td>
                    <td className="py-2.5 num text-muted">{b.mape}%</td>
                    <td className="py-2.5"><Spark data={b.trend} color={b.tone === "bad" ? "#D63649" : b.tone === "warn" ? "#C98A00" : "#2F5BEA"} /></td>
                    <td className="py-2.5 text-right">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          b.tone === "good" && "bg-good/10 text-good",
                          b.tone === "warn" && "bg-warn/10 text-warn",
                          b.tone === "bad" && "bg-danger/10 text-danger"
                        )}
                      >
                        {b.action}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* Network demand vs plan */}
        <Panel title="Demand vs plan" desc="Network units, last 8 weeks.">
          <div className="h-[196px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={NETWORK_DEMAND} margin={{ top: 6, right: 6, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="dvp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2F5BEA" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#2F5BEA" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,27,45,0.06)" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid rgba(15,27,45,0.1)" }} />
                <Area type="monotone" dataKey="plan" stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4 3" fill="none" />
                <Area type="monotone" dataKey="actual" stroke="#2F5BEA" strokeWidth={2.4} fill="url(#dvp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-4 text-[10px] text-muted/70">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-brand" /> Actual</span>
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-[#94A3B8]" /> Plan</span>
            <span className="ml-auto flex items-center gap-1 font-semibold text-good"><ArrowUpRight className="h-3 w-3" /> +3.4% vs plan</span>
          </div>
        </Panel>
      </div>

      <Footnote>
        Illustrative demo data. Figures are internally consistent and reflect the target operating state; they are not
        live client numbers. Signals from Competitor Scout and Market Signals feed the forecasts shown here.
      </Footnote>
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" | "warn" }) {
  return (
    <div className="flex items-center justify-between border-b border-black/[0.05] pb-2 text-[12px] last:border-0">
      <span className="text-muted/75">{label}</span>
      <span
        className={cn(
          "num font-semibold",
          tone === "good" && "text-good",
          tone === "bad" && "text-danger",
          tone === "warn" && "text-warn",
          !tone && "text-ink"
        )}
      >
        {value}
      </span>
    </div>
  );
}
