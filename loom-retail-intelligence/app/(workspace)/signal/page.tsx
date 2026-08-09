"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import {
  Camera,
  CheckCircle2,
  CloudSun,
  Factory,
  Loader2,
  Radar,
  Search,
  Store,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Metric, Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LAUNCH_STAGES, SIGNALS } from "@/data/loom";
import { cn } from "@/lib/utils";

const ICONS = [Camera, Search, TrendingUp, CloudSun, Store];

type CellState = "idle" | "spawning" | "live";

export default function SignalPage() {
  const [cell, setCell] = React.useState<CellState>("idle");
  const [step, setStep] = React.useState(0);

  const STEPS = [
    "Corroborating signal across five sources",
    "Reserving capacity at 3 converted facilities",
    "Sizing first commitment at 480 units",
    "Routed to planner for sign-off · human decides",
  ];

  React.useEffect(() => {
    if (cell !== "spawning") return;
    if (step >= STEPS.length) {
      const t = setTimeout(() => setCell("live"), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 720);
    return () => clearTimeout(t);
  }, [cell, step, STEPS.length]);

  const totalAsIs = LAUNCH_STAGES.reduce((a, s) => a + s.asIs, 0);
  const totalToBe = LAUNCH_STAGES.reduce((a, s) => a + s.toBe, 0);

  return (
    <div>
      <PageHeader
        eyebrow="Market Signals"
        title="Catch the trend while it is still rising"
        subtitle="Catch a micro-trend early and turn it into a launch before it fades. Signals are ranked by strength across social, search, licensed feeds and your own floor — then a planner decides what to fast-track."
        right={
          <>
            <Badge variant="default">
              <Radar className="h-2.5 w-2.5" /> 5 sources live
            </Badge>
            <Badge variant="neutral">Licensed feeds · never scraped</Badge>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Signal sources */}
        <Panel
          className="lg:col-span-2"
          title="Signal sources"
          desc="Weighted corroboration. No single source can trigger a commitment."
          pad={false}
        >
          <div className="divide-y divide-black/[0.06]">
            {SIGNALS.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={s.source}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.09 }}
                  className="group px-5 py-3.5 transition-colors hover:bg-surface/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[12.5px] font-semibold">{s.source}</span>
                        <span className="shrink-0 font-display text-[13px] font-semibold tabular text-brand">
                          {s.metric}
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-muted/70">{s.label}</div>
                    </div>
                    <div className="h-8 w-16 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={s.trend.map((v) => ({ v }))}>
                          <Area
                            type="monotone"
                            dataKey="v"
                            stroke="#2F5BEA"
                            strokeWidth={1.6}
                            fill="#2F5BEA"
                            fillOpacity={0.12}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Progress value={s.weight * 100} className="h-1" delay={i * 0.08} />
                    <span className="w-10 shrink-0 text-right text-[10px] tabular text-muted/60">
                      w {s.weight.toFixed(2)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Panel>

        {/* Opportunity card */}
        <Panel
          className="lg:col-span-3"
          title="AI opportunity"
          desc="Corroborated across all five sources. Confidence gate cleared at 0.87."
          right={<Badge variant="warn">Window closes in 34 hrs</Badge>}
        >
          <div className="rounded-xl border border-brand/25 bg-gradient-to-br from-brand-soft/70 to-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="label-xs text-brand-ink">Emerging attribute cluster</div>
                <h3 className="mt-1.5 font-display text-[22px] font-semibold leading-tight tracking-tight">
                  Pistachio utility co-ord · relaxed fit, cotton twill
                </h3>
                <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-muted">
                  Attribute-level demand, not SKU-level. Silhouette, fabric and colour corroborate
                  independently across social, search, licensed feeds and 1,284 in-store demand-misses
                  captured by Loom Floor.
                </p>
              </div>
              <div className="text-right">
                <div className="label-xs">Signal strength</div>
                <div className="font-display text-[34px] font-semibold leading-none tabular text-brand">
                  0.87
                </div>
                <div className="mt-1 text-[10.5px] text-muted/65">gate at 0.75</div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Metric label="Est. incremental revenue" value="₹6.2 Cr" tone="good" />
              <Metric label="First commitment" value="480 units" />
              <Metric label="Reorder lead time" value="10–14 days" />
              <Metric label="Unit-cost premium" value="+18%" tone="bad" />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                onClick={() => {
                  if (cell === "idle") {
                    setCell("spawning");
                    setStep(0);
                  }
                }}
                disabled={cell !== "idle"}
                size="lg"
              >
                {cell === "idle" && (
                  <>
                    <Zap className="h-4 w-4" /> Fast-track a launch
                  </>
                )}
                {cell === "spawning" && (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Provisioning…
                  </>
                )}
                {cell === "live" && (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Launch RC-118 fast-tracked
                  </>
                )}
              </Button>
              {cell !== "idle" && (
                <button
                  onClick={() => {
                    setCell("idle");
                    setStep(0);
                  }}
                  className="text-[12px] font-semibold text-muted/60 underline-offset-4 hover:text-ink hover:underline"
                >
                  Reset demo
                </button>
              )}
              <span className="text-[11px] text-muted/60">
                Human decides, AI advises — a launch needs planner sign-off.
              </span>
            </div>

            <AnimatePresence>
              {cell !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 overflow-hidden"
                >
                  <div className="space-y-1.5 rounded-lg border border-black/[0.07] bg-white p-3.5">
                    {STEPS.map((s, i) => {
                      const done = step > i || cell === "live";
                      const active = step === i && cell === "spawning";
                      return (
                        <div key={s} className="flex items-center gap-2.5">
                          {done ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-good" />
                          ) : active ? (
                            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-brand" />
                          ) : (
                            <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15" />
                          )}
                          <span
                            className={cn(
                              "text-[12px] transition-colors",
                              done ? "text-ink" : active ? "text-brand" : "text-muted/45"
                            )}
                          >
                            {s}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Factory, k: "Facilities converted", v: "3 of 30", s: "Quick-response sourcing" },
              { icon: Store, k: "Minimum run", v: "300–500 units", s: "vs bulk EOQ under the old buy" },
              { icon: TrendingUp, k: "Buy structure", v: "70 / 30 in-season", s: "from 100% pre-season" },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.k} className="rounded-lg border border-black/[0.07] bg-white p-3.5">
                  <Icon className="h-4 w-4 text-brand" />
                  <div className="mt-2 label-xs">{c.k}</div>
                  <div className="mt-0.5 font-display text-[15px] font-semibold">{c.v}</div>
                  <div className="mt-0.5 text-[10.5px] text-muted/60">{c.s}</div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      {/* Launch timeline */}
      <Panel
        className="mt-4"
        title="Launch timeline · 14 weeks to 6"
        desc="Only 2.5 weeks come from AI. The other 5.5 come from 3D sampling and from deleting a sequential approval chain."
        right={
          <div className="flex items-center gap-2">
            <Badge variant="neutral">As-is {totalAsIs} wks</Badge>
            <Badge variant="success">To-be {totalToBe} wks</Badge>
          </div>
        }
      >
        <div className="space-y-5">
          {(["asIs", "toBe"] as const).map((mode) => (
            <div key={mode}>
              <div className="mb-2 flex items-center gap-2">
                <span className="label-sm">{mode === "asIs" ? "As-is · 14 weeks" : "To-be · 6 weeks"}</span>
                <span className="h-px flex-1 bg-black/[0.07]" />
              </div>
              <div className="flex gap-1 overflow-hidden rounded-lg">
                {LAUNCH_STAGES.map((s, i) => {
                  const val = mode === "asIs" ? s.asIs : s.toBe;
                  const total = mode === "asIs" ? totalAsIs : totalToBe;
                  return (
                    <motion.div
                      key={s.stage}
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: `${(val / total) * 100}%`, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        "group relative min-w-0 rounded-md px-3 py-3.5",
                        mode === "asIs" ? "bg-surface" : "bg-brand-soft"
                      )}
                    >
                      <div
                        className={cn(
                          "truncate text-[11.5px] font-semibold",
                          mode === "asIs" ? "text-muted" : "text-brand-ink"
                        )}
                      >
                        {s.stage}
                      </div>
                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="font-display text-[15px] font-semibold tabular">{val}</span>
                        <span className="text-[10px] text-muted/60">wks</span>
                      </div>
                      {mode === "toBe" && (
                        <div className="mt-1 truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-brand/70">
                          {s.lever}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <Metric label="Trend scan" value="3 wks → 0.5" tone="good" />
          <Metric label="Physical sampling" value="4 wks → 1.5" tone="good" />
          <Metric label="Sequential approvals" value="3 wks → 0.5" tone="good" />
          <Metric label="Production commit" value="2 wks → 2.0" />
        </div>
      </Panel>

      <Footnote>
        Trend data from licensed feeds (Stylumia, EDITED, DataWeave). The launch-cycle breakdown is
        illustrative; the fast-track premium reflects short-run sourcing —
        roughly 18% on the fast-lane share of COGS. Demo mockup with simulated signals.
      </Footnote>
    </div>
  );
}
