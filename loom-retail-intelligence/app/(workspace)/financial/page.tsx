"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";
import { Banknote, PiggyBank, TrendingUp } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { CASH_CURVE, EBITDA_BRIDGE, INVESTMENT, REVENUE_BRIDGE, SCENARIOS } from "@/data/loom";
import { cn } from "@/lib/utils";

const typeColor: Record<string, string> = {
  total: "#0F1B2D",
  market: "#94A3B8",
  self: "#2F5BEA",
  drag: "#D63649",
};

function Waterfall({ data, unit }: { data: { label: string; value: number; type: string }[]; unit: string }) {
  // Compute bar edges (bottom/top) in value-space
  let cursor = 0;
  const bars = data.map((d) => {
    let bottom: number, top: number;
    if (d.type === "total") {
      bottom = 0;
      top = d.value;
      cursor = d.value;
    } else if (d.value >= 0) {
      bottom = cursor;
      top = cursor + d.value;
      cursor += d.value;
    } else {
      top = cursor;
      bottom = cursor + d.value;
      cursor += d.value;
    }
    return { ...d, bottom, top };
  });

  const edges = bars.flatMap((b) => [b.bottom, b.top]);
  const rawMin = Math.min(...edges);
  const rawMax = Math.max(...edges);
  // Truncated axis so small steps stay legible against a large base
  const pad = (rawMax - rawMin) * 0.12;
  const axisMin = Math.max(0, rawMin - pad);
  const axisMax = rawMax + pad;
  const span = axisMax - axisMin;
  const pctBottom = (v: number) => ((v - axisMin) / span) * 100;

  return (
    <div>
      <div className="relative h-[300px] w-full">
        {/* gridlines */}
        {[0, 25, 50, 75, 100].map((g) => (
          <div key={g} className="absolute inset-x-0 border-t border-dashed border-black/[0.06]" style={{ bottom: `${g}%` }} />
        ))}
        <div className="absolute inset-0 flex items-end gap-1.5 px-1">
          {bars.map((b, i) => {
            const h = ((b.top - b.bottom) / span) * 100;
            return (
              <div key={i} className="relative flex h-full flex-1 flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute w-full origin-bottom rounded-[3px]"
                  style={{
                    bottom: `${pctBottom(b.bottom)}%`,
                    height: `${Math.max(h, 0.6)}%`,
                    background: typeColor[b.type],
                  }}
                  title={`${b.label}: ${b.value >= 0 ? "+" : ""}${b.value} ${unit}`}
                />
                <span
                  className="absolute -top-0.5 w-full text-center text-[9px] font-semibold num text-muted"
                  style={{ bottom: `calc(${pctBottom(b.top)}% + 2px)` }}
                >
                  {b.type === "total" ? b.value.toLocaleString("en-IN") : `${b.value >= 0 ? "+" : ""}${b.value}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex gap-1.5 px-1">
        {bars.map((b, i) => (
          <div key={i} className="flex-1 text-center text-[8.5px] leading-tight text-muted/70">{b.label}</div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 text-[10px] text-muted/70">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: typeColor.total }} /> Total</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: typeColor.self }} /> Loom-driven</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: typeColor.market }} /> Market</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: typeColor.drag }} /> Drag</span>
        <span className="ml-auto italic">Axis truncated to keep steps legible</span>
      </div>
    </div>
  );
}

export default function FinancialPage() {
  const [tab, setTab] = React.useState("revenue");
  const invTotal = INVESTMENT.reduce((s, d) => s + d.value, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Business Impact"
        title="What the platform is worth, reported as arithmetic"
        subtitle="The rupee case behind Loom: how revenue and margin build up, when the investment pays back, and where the money goes."
        right={<Badge variant="neutral">₹{invTotal} Cr investment cap</Badge>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-brand/30 bg-gradient-to-b from-brand-soft/60 to-white p-4 shadow-card">
          <div className="flex items-center justify-between"><span className="label-xs">Run-rate uplift</span><TrendingUp className="h-3.5 w-3.5 text-brand/70" /></div>
          <div className="mt-2 font-display text-[22px] font-semibold text-ink num">₹301 Cr<span className="text-[13px] font-medium text-muted">/yr</span></div>
          <div className="mt-0.5 text-[11px] text-muted/65">EBITDA, at full run-rate</div>
        </div>
        <div className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card">
          <div className="flex items-center justify-between"><span className="label-xs">Investment</span><Banknote className="h-3.5 w-3.5 text-brand/70" /></div>
          <div className="mt-2 font-display text-[22px] font-semibold text-ink num">₹200 Cr</div>
          <div className="mt-0.5 text-[11px] text-muted/65">over 36 months, capped</div>
        </div>
        <div className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card">
          <div className="flex items-center justify-between"><span className="label-xs">Cash break-even</span><PiggyBank className="h-3.5 w-3.5 text-brand/70" /></div>
          <div className="mt-2 font-display text-[22px] font-semibold text-ink num">Month 15</div>
          <div className="mt-0.5 text-[11px] text-muted/65">payback ≈ 14 months</div>
        </div>
        <div className="rounded-xl border border-black/[0.07] bg-white p-4 shadow-card">
          <div className="flex items-center justify-between"><span className="label-xs">36-month cash</span><TrendingUp className="h-3.5 w-3.5 text-brand/70" /></div>
          <div className="mt-2 font-display text-[22px] font-semibold text-good num">+₹800 Cr</div>
          <div className="mt-0.5 text-[11px] text-muted/65">cumulative, net of spend</div>
        </div>
      </div>

      <div className="mt-4">
        <Panel
          title="Value bridge"
          desc={tab === "revenue" ? "FY24 → FY25 revenue, ₹ Cr." : "EBITDA build to run-rate, ₹ Cr."}
          right={
            <Tabs
              tabs={[{ id: "revenue", label: "Revenue" }, { id: "ebitda", label: "EBITDA" }]}
              active={tab}
              onChange={setTab}
              size="sm"
            />
          }
        >
          {tab === "revenue" ? (
            <Waterfall data={REVENUE_BRIDGE} unit="₹ Cr" />
          ) : (
            <Waterfall data={EBITDA_BRIDGE} unit="₹ Cr" />
          )}
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* J-curve */}
        <Panel className="lg:col-span-2" title="Cumulative cash (J-curve)" desc="Net cash position across the 36-month roll-out, ₹ Cr.">
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CASH_CURVE} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="cash" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#12A150" stopOpacity={0.25} />
                    <stop offset="55%" stopColor="#2F5BEA" stopOpacity={0.05} />
                    <stop offset="100%" stopColor="#D63649" stopOpacity={0.12} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,27,45,0.06)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#5B6675" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid rgba(15,27,45,0.1)" }} formatter={(v: number) => `₹${v} Cr`} />
                <ReferenceLine y={0} stroke="#94A3B8" strokeWidth={1} />
                <ReferenceLine x="M15" stroke="#12A150" strokeDasharray="4 3" label={{ value: "Break-even", fontSize: 10, fill: "#12A150", position: "top" }} />
                <Area type="monotone" dataKey="cash" stroke="#2F5BEA" strokeWidth={2.6} fill="url(#cash)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Allocation */}
        <Panel title="Where the ₹200 Cr goes" desc="Investment by workstream.">
          <div className="space-y-2">
            {INVESTMENT.map((d) => (
              <div key={d.item}>
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="text-ink">{d.item}</span>
                  <span className="num font-semibold text-muted">₹{d.value}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${(d.value / 46) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Scenarios */}
      <div className="mt-4">
        <Panel title="Scenario range" desc="Conservative, base and aggressive cases against the key metrics.">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-black/[0.06] text-left text-[10px] uppercase tracking-wide text-muted/60">
                  <th className="pb-2 font-semibold">Metric</th>
                  <th className="pb-2 font-semibold">Conservative</th>
                  <th className="pb-2 font-semibold">Base</th>
                  <th className="pb-2 font-semibold">Aggressive</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {SCENARIOS.map((s) => (
                  <tr key={s.metric}>
                    <td className="py-2.5 font-semibold text-ink">{s.metric}</td>
                    <td className="py-2.5 num text-muted">{s.conservative}</td>
                    <td className="py-2.5 num font-semibold text-brand">{s.base}</td>
                    <td className="py-2.5 num text-muted">{s.aggressive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <Footnote>
        Illustrative figures. Bridges tie exactly (revenue to ₹6,440 Cr, EBITDA to ₹833 Cr run-rate); investment sums to
        the ₹200 Cr cap. Value is attributed to the platform on a conservative basis and reported, not assumed.
      </Footnote>
    </div>
  );
}
