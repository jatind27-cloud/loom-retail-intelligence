"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, Info, Ruler, ShieldCheck, Sparkles, Undo2 } from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { FIT_METRICS } from "@/data/loom";
import { cn } from "@/lib/utils";

const FITS = ["Relaxed", "Regular", "Slim"] as const;

function recommend(height: number, weight: number, fit: string) {
  // Purely illustrative heuristic for the demo.
  const bmi = weight / Math.pow(height / 100, 2);
  const fitAdj = fit === "Relaxed" ? 1.4 : fit === "Slim" ? -1.2 : 0;
  const index = bmi + fitAdj;
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const raw = (index - 17.5) / 2.35;
  const i = Math.max(0, Math.min(sizes.length - 1, Math.round(raw)));
  const frac = Math.abs(raw - Math.round(raw));
  const confidence = Math.max(0.52, Math.min(0.96, 0.96 - frac * 0.9));
  const dist = sizes.map((s, si) => {
    const d = Math.abs(si - raw);
    return { size: s, prob: Math.max(0.01, Math.exp(-(d * d) / 0.55)) };
  });
  const sum = dist.reduce((a, d) => a + d.prob, 0);
  return {
    size: sizes[i],
    confidence,
    dist: dist.map((d) => ({ ...d, prob: d.prob / sum })),
    returnProb: Math.max(0.04, Math.min(0.42, 0.34 - confidence * 0.3)),
  };
}

export default function FitPage() {
  const [height, setHeight] = React.useState(174);
  const [weight, setWeight] = React.useState(76);
  const [fit, setFit] = React.useState<string>("Regular");

  const r = React.useMemo(() => recommend(height, weight, fit), [height, weight, fit]);
  const gated = r.confidence < 0.75;

  return (
    <div>
      <PageHeader
        eyebrow="Fit & Returns"
        title="Right size first time, fewer returns after"
        subtitle="A size-and-fit recommender at the product page, tuned per body type and per style. It lifts first-time fit accuracy and pulls the return rate down — starting with the brands where returns hurt most."
        right={
          <>
            <Badge variant="default">
              <Ruler className="h-2.5 w-2.5" /> SpeedStyle · SS-4471-B
            </Badge>
            <Badge variant="neutral">Confidence gate 0.75</Badge>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Input */}
        <Panel
          className="lg:col-span-2"
          title="Customer inputs"
          desc="Three inputs, no body scan, no photograph. Minimal data collected under DPDP purpose limitation."
        >
          <div className="space-y-5">
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="label-sm">Height</span>
                <span className="font-display text-[18px] font-semibold tabular">{height} cm</span>
              </div>
              <Slider value={height} onChange={setHeight} min={145} max={200} />
              <div className="mt-1 flex justify-between text-[10px] text-muted/50">
                <span>145</span>
                <span>200</span>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="label-sm">Weight</span>
                <span className="font-display text-[18px] font-semibold tabular">{weight} kg</span>
              </div>
              <Slider value={weight} onChange={setWeight} min={40} max={130} />
              <div className="mt-1 flex justify-between text-[10px] text-muted/50">
                <span>40</span>
                <span>130</span>
              </div>
            </div>

            <div>
              <span className="label-sm">Preferred fit</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {FITS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFit(f)}
                    className={cn(
                      "rounded-lg border py-2.5 text-[12px] font-semibold transition-all",
                      fit === f
                        ? "border-brand bg-brand-soft text-brand-ink shadow-sm"
                        : "border-black/[0.08] bg-white text-muted hover:border-brand/40"
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-black/[0.07] bg-surface/60 p-3">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-good" />
              <p className="text-[11px] leading-relaxed text-muted">
                Purpose-bound consent. Measurements are used for the fit recommendation only, never for
                advertising segmentation, and are deletable on request under DPDP Rules 2025.
              </p>
            </div>
          </div>
        </Panel>

        {/* Recommendation */}
        <Panel
          className="lg:col-span-3"
          title="AI size recommendation"
          desc="Trained on a rebuilt reason-code taxonomy — the engine was deliberately not trained until M3, because the old codes were useless."
          right={
            <Badge variant={gated ? "warn" : "success"}>
              {gated ? "Below gate · two sizes offered" : "Above gate · single recommendation"}
            </Badge>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div
              className={cn(
                "rounded-xl border p-5 transition-colors",
                gated
                  ? "border-warn/35 bg-warn/[0.07]"
                  : "border-brand/25 bg-gradient-to-br from-brand-soft/70 to-white"
              )}
            >
              <div className="label-xs">Recommended size</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={r.size + String(gated)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-1 font-display text-[52px] font-semibold leading-none tracking-tight text-ink"
                >
                  {gated
                    ? `${r.dist.reduce((a, b) => (a.prob > b.prob ? a : b)).size} / ${
                        [...r.dist].sort((a, b) => b.prob - a.prob)[1].size
                      }`
                    : r.size}
                </motion.div>
              </AnimatePresence>
              <div className="mt-3 space-y-2">
                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="text-muted">Confidence</span>
                    <span
                      className={cn(
                        "font-semibold tabular",
                        gated ? "text-warn" : "text-good"
                      )}
                    >
                      {r.confidence.toFixed(2)}
                    </span>
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                    <motion.div
                      className={cn("h-full rounded-full", gated ? "bg-warn" : "bg-good")}
                      animate={{ width: `${r.confidence * 100}%` }}
                      transition={{ duration: 0.4 }}
                    />
                    <div className="absolute left-[75%] top-0 h-full w-px bg-ink/50" />
                  </div>
                  <div className="mt-1 text-[9.5px] text-muted/50">gate at 0.75</div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="text-muted">Return probability</span>
                    <span
                      className={cn(
                        "font-semibold tabular",
                        r.returnProb > 0.2 ? "text-danger" : "text-good"
                      )}
                    >
                      {(r.returnProb * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                    <motion.div
                      className={cn("h-full rounded-full", r.returnProb > 0.2 ? "bg-danger" : "bg-good")}
                      animate={{ width: `${r.returnProb * 200}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  <div className="mt-1 text-[9.5px] text-muted/50">
                    category baseline 28% · SpeedStyle
                  </div>
                </div>
              </div>

              {gated && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 flex items-start gap-2 rounded-lg bg-white/80 p-2.5"
                >
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" />
                  <span className="text-[10.5px] leading-relaxed text-muted">
                    Below 0.75 the system says <em>we're not sure</em> and offers two sizes rather than
                    guessing. Saying so is cheaper than a return.
                  </span>
                </motion.div>
              )}
            </div>

            <div>
              <div className="label-sm mb-2">Size probability distribution</div>
              <div className="h-[176px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={r.dist} margin={{ top: 8, right: 4, left: -26, bottom: 0 }}>
                    <XAxis dataKey="size" tick={{ fontSize: 11, fill: "#8a8a8a" }} axisLine={false} tickLine={false} />
                    <YAxis
                      tick={{ fontSize: 10, fill: "#8a8a8a" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${Math.round(v * 100)}%`}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(0,0,0,0.03)" }}
                      formatter={(v: number) => [`${(v * 100).toFixed(1)}%`, "probability"]}
                      contentStyle={{
                        borderRadius: 8,
                        border: "1px solid rgba(0,0,0,0.08)",
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="prob" radius={[4, 4, 0, 0]}>
                      {r.dist.map((d, i) => (
                        <Cell
                          key={i}
                          fill={d.size === r.size && !gated ? "#2F5BEA" : "rgba(242,107,33,0.28)"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 rounded-lg border border-black/[0.07] bg-surface/60 p-3">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-brand" />
                  <span className="label-xs text-brand-ink">Disclosure</span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  “Styled with AI. Chosen by people.” appears on every AI touchpoint, satisfying EU AI Act
                  Article 50 — live since 2 August 2026.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="lg">
              Add size {gated ? r.dist.reduce((a, b) => (a.prob > b.prob ? a : b)).size : r.size} to bag
              <ArrowRight className="h-4 w-4" />
            </Button>
            {gated && (
              <Button size="lg" variant="outline">
                <Undo2 className="h-4 w-4" /> Send both sizes, free return
              </Button>
            )}
          </div>
        </Panel>
      </div>

      {/* Before vs after */}
      <Panel
        className="mt-4"
        title="Before vs after"
        desc="Fewer returns is one of the largest value lines in the platform — cleaner sizing means fuller-price sell-through and lower reverse-logistics cost."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FIT_METRICS.map((m, i) => {
            const improving = m.after > m.before;
            const good = m.label.includes("return") ? !improving : improving;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-lg border border-black/[0.07] bg-white p-4"
              >
                <div className="label-xs leading-tight">{m.label}</div>
                <div className="mt-2.5 flex items-end gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted/50">FY24</div>
                    <div className="font-display text-[19px] font-semibold tabular text-muted/45">
                      {m.before}
                      {m.unit}
                    </div>
                  </div>
                  <ArrowRight className="mb-1.5 h-3.5 w-3.5 text-muted/30" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-brand">Target</div>
                    <div
                      className={cn(
                        "font-display text-[19px] font-semibold tabular",
                        good ? "text-good" : "text-ink"
                      )}
                    >
                      {m.after}
                      {m.unit}
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 flex h-1.5 gap-1">
                  <div className="h-full flex-1 rounded-full bg-black/[0.08]" />
                  <motion.div
                    initial={{ flex: 0 }}
                    animate={{ flex: 1 }}
                    transition={{ duration: 0.9, delay: 0.2 + i * 0.08 }}
                    className="h-full rounded-full bg-brand"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Metric label="Returned GMV, SpeedStyle" value="₹548.8 Cr of ₹1,029 Cr" tone="bad" />
          <Metric label="Cost of a return (A3)" value="22% of returned value" />
          <Metric label="Returns benefit, EBITDA bridge" value="+₹100 Cr" tone="good" />
        </div>
      </Panel>

      <Footnote>
        The size engine shown here is an illustrative heuristic for demonstration only — no model is
        deployed. Returns pool from Exhibit 1 × Exhibit 2; cost of a return is assumption A3. Reason-code
        taxonomy rebuilt in M0–M3 before the engine is trained (risk register, A-09).
      </Footnote>
    </div>
  );
}
