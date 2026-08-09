"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Boxes, CheckCircle2, Sparkles, TriangleAlert } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs } from "@/components/ui/tabs";
import {
  FORECAST_SERIES,
  HEATMAP,
  HEATMAP_CATEGORIES,
  HEATMAP_REGIONS,
} from "@/data/loom";
import { cn } from "@/lib/utils";

const RECS = [
  {
    sku: "SS-4471-B · Oversized linen shirt",
    action: "Reorder 1,200 units",
    why: "Sell-through 71% at week 3 against a 52% plan. Attribute demand still rising in North and Metro NCR.",
    value: "₹38.4 L",
    confidence: 0.91,
    tier: "1-click",
  },
  {
    sku: "UE-8890-K · Cotton twill cargo",
    action: "Reallocate 640 units, West → South",
    why: "South sell-through 19 pts ahead; West carrying 41 days of cover against a 26-day target.",
    value: "₹12.1 L",
    confidence: 0.88,
    tier: "1-click",
  },
  {
    sku: "UE-SS26 · Knitwear capsule",
    action: "Markdown 24% in week 9",
    why: "Age plus velocity breach. Depth above 20% — the Brand Margin Steward decides, the model advises.",
    value: "₹1.9 Cr",
    confidence: 0.68,
    tier: "Human decides",
  },
  {
    sku: "TB-1180 · Basics core",
    action: "Hold. No action.",
    why: "Within tolerance. Suppressing low-value recommendations is what keeps the override rate honest.",
    value: "—",
    confidence: 0.95,
    tier: "Auto",
  },
];

export default function FlowPage() {
  const [reorder, setReorder] = React.useState(15);
  const [view, setView] = React.useState("forecast");

  // Simulation: markdown pool ₹380 Cr; reorder ratio drives recovery.
  const unsold = 26 - (reorder / 30) * 7;
  const markdownSaved = Math.round((reorder / 30) * 224);
  const markdownRemaining = 380 - markdownSaved;
  const premium = Math.round((reorder / 30) * 57);
  const net = markdownSaved - premium;
  const accuracy = 62 + (reorder / 30) * 16;

  return (
    <div>
      <PageHeader
        eyebrow="Demand Planning"
        title="Forecast less, commit later, reorder faster"
        subtitle="SKU-store forecasts you can act on: commit a smaller first buy, watch demand land, and let the reorder engine chase what's selling. Tune the in-season reorder split and see markdown and stock-out risk move live."
        right={
          <>
            <Badge variant="default">
              <Boxes className="h-2.5 w-2.5" /> 8,000 SKUs
            </Badge>
            <Badge variant="neutral">Attribute-level model</Badge>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Metric label="Forecast accuracy" value={`62% → ${accuracy.toFixed(0)}%`} tone="good" />
        <Metric label="Unsold rate" value={`26% → ${unsold.toFixed(1)}%`} tone="good" />
        <Metric label="Markdown pool" value={`₹380 Cr → ₹${markdownRemaining} Cr`} tone="good" />
        <Metric label="Override rate" value="11.4% · healthy band 8–15%" />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Panel
          className="lg:col-span-3"
          title="Demand view"
          desc="One SpeedStyle attribute cluster, eight weeks. The legacy model is smooth and wrong; Loom tracks the shape."
          right={
            <Tabs
              size="sm"
              active={view}
              onChange={setView}
              tabs={[
                { id: "forecast", label: "Forecast" },
                { id: "heatmap", label: "Inventory heatmap" },
              ]}
            />
          }
        >
          {view === "forecast" ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={FORECAST_SERIES} margin={{ top: 8, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="#EEE" vertical={false} />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#8a8a8a" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#8a8a8a" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 8,
                      border: "1px solid rgba(0,0,0,0.08)",
                      fontSize: 12,
                      boxShadow: "0 8px 24px -8px rgba(16,24,40,0.16)",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    name="Actual demand"
                    stroke="#0F1B2D"
                    strokeWidth={2.4}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="legacy"
                    name="Legacy plan (62%)"
                    stroke="#B9B9B9"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="loom"
                    name="Loom Flow (78%)"
                    stroke="#2F5BEA"
                    strokeWidth={2.4}
                    dot={{ r: 2.5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div>
              <div className="overflow-x-auto">
                <div className="min-w-[520px]">
                  <div className="mb-1.5 grid grid-cols-[130px_repeat(6,1fr)] gap-1">
                    <div />
                    {HEATMAP_CATEGORIES.map((c) => (
                      <div key={c} className="truncate text-center text-[10px] font-semibold text-muted/70">
                        {c}
                      </div>
                    ))}
                  </div>
                  {HEATMAP_REGIONS.map((r, ri) => (
                    <div key={r} className="mb-1 grid grid-cols-[130px_repeat(6,1fr)] items-center gap-1">
                      <div className="truncate pr-2 text-[11px] font-medium text-muted">{r}</div>
                      {HEATMAP[ri].map((v, ci) => (
                        <motion.div
                          key={ci}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (ri * 6 + ci) * 0.012 }}
                          className="group relative grid h-9 cursor-default place-items-center rounded"
                          style={{ background: `rgba(242,107,33,${0.08 + (v / 100) * 0.82})` }}
                        >
                          <span
                            className={cn(
                              "text-[11px] font-semibold tabular",
                              v > 60 ? "text-white" : "text-ink/80"
                            )}
                          >
                            {v}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[10.5px] text-muted/60">
                <span>Cover index · low</span>
                <span className="h-2 flex-1 rounded-full bg-gradient-to-r from-brand/10 to-brand" />
                <span>high</span>
              </div>
            </div>
          )}
        </Panel>

        {/* Reorder engine */}
        <Panel
          className="lg:col-span-2"
          title="Reorder engine"
          desc="Move the in-season share of the buy and watch the markdown trade resolve."
          right={<Badge variant="warn">Simulation</Badge>}
        >
          <div className="rounded-lg border border-black/[0.07] bg-surface/60 p-4">
            <div className="flex items-baseline justify-between">
              <span className="label-sm">In-season reorder ratio</span>
              <span className="font-display text-[22px] font-semibold tabular text-brand">
                {reorder}%
              </span>
            </div>
            <Slider value={reorder} onChange={setReorder} min={0} max={30} step={1} className="mt-3" />
            <div className="mt-1.5 flex justify-between text-[10px] text-muted/55">
              <span>0% · today, one commitment per season</span>
              <span>30% · M36 target</span>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {[
              { k: "Markdown avoided", v: `₹${markdownSaved} Cr`, tone: "good" as const },
              { k: "Response-cell premium", v: `−₹${premium} Cr`, tone: "bad" as const },
              { k: "Net EBITDA effect", v: `${net >= 0 ? "+" : ""}₹${net} Cr`, tone: net >= 0 ? ("good" as const) : ("bad" as const) },
              { k: "Unsold inventory", v: `${unsold.toFixed(1)}%`, tone: "good" as const },
              { k: "Full-price sell-through", v: `${(58 + (reorder / 30) * 14).toFixed(0)}%`, tone: "good" as const },
            ].map((r) => (
              <div
                key={r.k}
                className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-3 py-2.5"
              >
                <span className="text-[12px] text-muted">{r.k}</span>
                <motion.span
                  key={r.v}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "font-display text-[14px] font-semibold tabular",
                    r.tone === "good" && "text-good",
                    r.tone === "bad" && "text-danger"
                  )}
                >
                  {r.v}
                </motion.span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-brand/20 bg-brand-soft/60 p-3">
            <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
            <p className="text-[11px] leading-relaxed text-muted">
              The trade: pay an 18% premium on a small share of fast-lane units to avoid markdown on a far
              larger share. Expansion is stage-gated on realised cost, starting at 15% — not 30%.
            </p>
          </div>
        </Panel>
      </div>

      {/* Recommendations */}
      <Panel
        className="mt-4"
        title="AI recommendations"
        desc="Autonomy is a function of the cost of being wrong, not of technical capability."
        right={
          <Badge variant="neutral">
            <Sparkles className="h-2.5 w-2.5" /> 4 open · 1 escalated
          </Badge>
        }
        pad={false}
      >
        <div className="divide-y divide-black/[0.06]">
          {RECS.map((r, i) => (
            <motion.div
              key={r.sku}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="flex flex-wrap items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface/50"
            >
              <div className="min-w-0 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] text-muted/60">{r.sku}</span>
                  <Badge
                    variant={
                      r.tier === "Human decides" ? "risk" : r.tier === "Auto" ? "success" : "default"
                    }
                  >
                    {r.tier}
                  </Badge>
                </div>
                <div className="mt-1 font-display text-[14px] font-semibold">{r.action}</div>
                <p className="mt-1 text-[11.5px] leading-relaxed text-muted/75">{r.why}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="label-xs">Value</div>
                  <div className="font-display text-[14px] font-semibold tabular">{r.value}</div>
                </div>
                <div className="text-right">
                  <div className="label-xs">Confidence</div>
                  <div
                    className={cn(
                      "font-display text-[14px] font-semibold tabular",
                      r.confidence < 0.75 ? "text-warn" : "text-good"
                    )}
                  >
                    {r.confidence.toFixed(2)}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={r.tier === "Human decides" ? "outline" : "default"}
                  className="min-w-[92px]"
                >
                  {r.tier === "Human decides" ? "Review" : r.tier === "Auto" ? "Logged" : "Approve"}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="flex items-center gap-2 border-t border-black/[0.06] bg-surface/50 px-5 py-3">
          <CheckCircle2 className="h-3.5 w-3.5 text-good" />
          <span className="text-[11.5px] text-muted">
            Override-rate floor of 5%. Below it, the review is of the planner, not the model — validating
            everything is not oversight, it is rubber-stamping.
          </span>
        </div>
      </Panel>

      <Footnote>
        Simulation is illustrative and bounded by the case: ₹380 Cr markdown pool, 26% unsold, 62%
        forecast accuracy (Exhibit-derived). Premium follows assumption A6; contribution margin A5 at 25%.
        Demonstration mockup — no live planning system is connected.
      </Footnote>
    </div>
  );
}
