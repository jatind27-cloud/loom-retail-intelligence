"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  Clock,
  Loader2,
  Mic,
  Package,
  Search,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import { Footnote, PageHeader } from "@/components/shell";
import { Panel } from "@/components/stat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FLOOR_METRICS, STORE_STOCK } from "@/data/loom";
import { cn } from "@/lib/utils";

const STAFFING = [
  { slot: "11:00–13:00", footfall: 34, staff: 4, need: 3, note: "Over-staffed by 1 · move to stock prep" },
  { slot: "13:00–16:00", footfall: 58, staff: 4, need: 4, note: "Balanced" },
  { slot: "16:00–19:00", footfall: 96, staff: 4, need: 6, note: "Under-staffed by 2 · pull from Tue shift" },
  { slot: "19:00–21:00", footfall: 71, staff: 5, need: 5, note: "Balanced" },
];

export default function FloorPage() {
  const [query, setQuery] = React.useState("");
  const [searching, setSearching] = React.useState(false);
  const [result, setResult] = React.useState<(typeof STORE_STOCK)[number] | null>(null);
  const [reserved, setReserved] = React.useState(false);
  const [missLogged, setMissLogged] = React.useState(false);

  function runSearch(sku?: string) {
    const target = STORE_STOCK.find((s) => (sku ? s.sku === sku : true)) ?? STORE_STOCK[0];
    setSearching(true);
    setResult(null);
    setReserved(false);
    setTimeout(() => {
      setResult(target);
      setSearching(false);
    }, 700);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Store Ops"
        title="Give associates instant stock answers on the floor"
        subtitle="Associates check stock, find sizes across nearby stores and the DC, and log demand they can't fulfil — in seconds, from the shop floor. Every miss they capture becomes a demand signal upstream."
        right={
          <>
            <Badge variant="default">
              <Store className="h-2.5 w-2.5" /> Ambience Mall, Gurgaon
            </Badge>
            <Badge variant="success">Daily active use 84%</Badge>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Device mock */}
        <div className="lg:col-span-2">
          <div className="mx-auto w-full max-w-[360px] rounded-[28px] border border-black/10 bg-ink p-2.5 shadow-exec">
            <div className="overflow-hidden rounded-[20px] bg-white">
              {/* device header */}
              <div className="flex items-center justify-between bg-ink px-4 pb-3 pt-2.5">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded bg-brand text-[10px] font-bold text-white">
                    L
                  </span>
                  <div className="leading-none">
                    <div className="text-[11.5px] font-semibold text-white">Loom Floor</div>
                    <div className="mt-0.5 text-[9px] text-white/45">Priya S. · Associate</div>
                  </div>
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-brand">
                  Shift 2
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 rounded-lg border border-black/[0.09] bg-surface px-3 py-2.5">
                  <Search className="h-3.5 w-3.5 shrink-0 text-muted/50" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && runSearch()}
                    placeholder="Linen shirt, size M…"
                    className="w-full bg-transparent text-[12.5px] outline-none placeholder:text-muted/40"
                  />
                  <Mic className="h-3.5 w-3.5 shrink-0 text-brand" />
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {STORE_STOCK.map((s) => (
                    <button
                      key={s.sku}
                      onClick={() => {
                        setQuery(s.name);
                        runSearch(s.sku);
                      }}
                      className="rounded-full border border-black/[0.09] bg-white px-2.5 py-1 text-[10px] font-medium text-muted transition-colors hover:border-brand/40 hover:bg-brand-soft"
                    >
                      {s.sku}
                    </button>
                  ))}
                </div>

                <div className="mt-3 min-h-[268px]">
                  <AnimatePresence mode="wait">
                    {searching && (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-2 pt-6"
                      >
                        <div className="flex items-center justify-center gap-2 text-[11.5px] text-muted/60">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-brand" />
                          Checking store, DC and 4 nearby stores…
                        </div>
                        {[0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className="relative h-11 overflow-hidden rounded-lg bg-surface"
                          >
                            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {result && !searching && (
                      <motion.div
                        key={result.sku}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-2.5"
                      >
                        <div className="rounded-lg border border-black/[0.08] p-3">
                          <div className="text-[12.5px] font-semibold leading-snug">{result.name}</div>
                          <div className="mt-0.5 font-mono text-[10px] text-muted/55">
                            {result.sku} · size {result.size}
                          </div>
                          <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                            <div className="rounded bg-danger/10 py-1.5">
                              <div className="font-display text-[15px] font-semibold tabular text-danger">
                                {result.store}
                              </div>
                              <div className="text-[9px] uppercase tracking-wider text-muted/60">
                                This store
                              </div>
                            </div>
                            <div className="rounded bg-good/10 py-1.5">
                              <div className="font-display text-[15px] font-semibold tabular text-good">
                                {result.dc}
                              </div>
                              <div className="text-[9px] uppercase tracking-wider text-muted/60">DC</div>
                            </div>
                            <div className="rounded bg-surface py-1.5">
                              <div className="font-display text-[15px] font-semibold tabular">4</div>
                              <div className="text-[9px] uppercase tracking-wider text-muted/60">
                                Nearby
                              </div>
                            </div>
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 text-[10.5px] text-muted/70">
                            <Package className="h-3 w-3" /> {result.nearby} · {result.eta}
                          </div>
                        </div>

                        <div className="rounded-lg border border-brand/25 bg-brand-soft/70 p-3">
                          <div className="flex items-center gap-1.5">
                            <Sparkles className="h-3 w-3 text-brand" />
                            <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-brand-ink">
                              Suggested alternative
                            </span>
                          </div>
                          <div className="mt-1 text-[11.5px] leading-snug text-ink">
                            {result.alt}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            size="sm"
                            className="w-full"
                            onClick={() => setReserved(true)}
                            disabled={reserved}
                          >
                            {reserved ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" /> Reserved
                              </>
                            ) : (
                              <>
                                <Bookmark className="h-3.5 w-3.5" /> Reserve item
                              </>
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full"
                            onClick={() => setMissLogged(true)}
                            disabled={missLogged}
                          >
                            {missLogged ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" /> Logged
                              </>
                            ) : (
                              <>
                                <Mic className="h-3.5 w-3.5" /> Log demand-miss
                              </>
                            )}
                          </Button>
                        </div>

                        <AnimatePresence>
                          {reserved && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="flex items-start gap-2 rounded-lg bg-good/10 p-2.5"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-good" />
                              <span className="text-[10.5px] leading-relaxed text-ink">
                                Held 24 hrs at Ambience Gurgaon. Customer notified by SMS with an
                                AI-disclosure footer.
                              </span>
                            </motion.div>
                          )}
                          {missLogged && (
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="flex items-start gap-2 rounded-lg bg-brand-soft p-2.5"
                            >
                              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                              <span className="text-[10.5px] leading-relaxed text-ink">
                                15-second capture sent to Loom Signal. This is the data point POS cannot
                                see: the customer who wanted it and left without buying.
                              </span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )}

                    {!result && !searching && (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid h-[240px] place-items-center px-6 text-center"
                      >
                        <div>
                          <Search className="mx-auto h-6 w-6 text-muted/25" />
                          <p className="mt-2 text-[11.5px] leading-relaxed text-muted/50">
                            Tap an SKU above, or type and press enter, to run a live stock lookup.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-3 max-w-[360px] text-center text-[10.5px] leading-relaxed text-muted/55">
            One screen, learnable in a single shift. That learnability — not readiness alone — is why
            Retail scores feasibility 4 while Manufacturing scores 2.
          </p>
        </div>

        {/* Right column */}
        <div className="space-y-4 lg:col-span-3">
          <Panel
            title="Productivity improvement"
            desc="Faster lookups mean more time selling — measured as daily active use, not transaction volume."
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FLOOR_METRICS.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-lg border border-black/[0.07] bg-white p-3.5"
                >
                  <div className="label-xs leading-tight">{m.label}</div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-[12px] text-muted/45 line-through">{m.before}</span>
                    <ArrowRight className="h-3 w-3 text-muted/30" />
                    <span className="font-display text-[17px] font-semibold tabular">{m.after}</span>
                  </div>
                  <div className="mt-1 text-[10.5px] font-semibold text-good">{m.delta}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-black/[0.07] bg-surface/60 p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <span className="label-sm">Selling capacity released</span>
                <span className="font-display text-[15px] font-semibold tabular text-brand">
                  3,080 FTE-eq
                </span>
              </div>
              <div className="flex h-7 overflow-hidden rounded-md">
                {[
                  { l: "Customer Advisor", v: 1850, c: "#2F5BEA" },
                  { l: "Store Experience Lead", v: 400, c: "#1E3FBF" },
                  { l: "Omnichannel", v: 380, c: "#0E9F97" },
                  { l: "Market Scout", v: 250, c: "#0F7B6C" },
                  { l: "New stores", v: 200, c: "#8A6D5C" },
                ].map((s, i) => (
                  <motion.div
                    key={s.l}
                    initial={{ width: 0 }}
                    animate={{ width: `${(s.v / 3080) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                    className="grid place-items-center overflow-hidden"
                    style={{ background: s.c }}
                    title={`${s.l} · ${s.v}`}
                  >
                    <span className="truncate px-1 text-[9.5px] font-semibold text-white">{s.v}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted/65">
                {["Customer Advisor 1,850", "Store Experience Lead 400", "Omnichannel 380", "Market Scout 250", "New stores 200"].map(
                  (l) => (
                    <span key={l}>{l}</span>
                  )
                )}
              </div>
            </div>
          </Panel>

          <Panel
            title="Staffing recommendations · today"
            desc="Footfall-matched rostering. The store manager accepts or overrides; the model never edits a roster."
            right={
              <Badge variant="neutral">
                <Users className="h-2.5 w-2.5" /> 17 associates
              </Badge>
            }
            pad={false}
          >
            <div className="divide-y divide-black/[0.06]">
              {STAFFING.map((s, i) => {
                const gap = s.need - s.staff;
                return (
                  <motion.div
                    key={s.slot}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.07 }}
                    className="flex items-center gap-4 px-5 py-3"
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0 text-muted/40" />
                    <span className="w-[92px] shrink-0 text-[12px] font-semibold tabular">{s.slot}</span>
                    <div className="flex-1">
                      <Progress value={s.footfall} delay={i * 0.06} barClassName="bg-ink/70" />
                      <div className="mt-1 text-[10.5px] text-muted/65">{s.note}</div>
                    </div>
                    <Badge variant={gap > 0 ? "risk" : gap < 0 ? "warn" : "success"}>
                      {gap > 0 ? `+${gap} needed` : gap < 0 ? `${gap} surplus` : "balanced"}
                    </Badge>
                  </motion.div>
                );
              })}
            </div>
            <div className="flex items-center gap-2 border-t border-black/[0.06] bg-surface/50 px-5 py-3">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-good" />
              <span className="text-[11.5px] text-muted">
                Rostering is advisory only. Any decision touching an employee's role sits in the
                human-decides class under Annex III, and the employee may contest it.
              </span>
            </div>
          </Panel>
        </div>
      </div>

      <Footnote>
        Demonstration mockup. Stock, footfall and staffing figures are simulated. Retail baseline from
        Exhibit 3 (10,000 headcount, 42% attrition) and Exhibit 4 (55% routine); capture rate 56% per
        assumption A2.
      </Footnote>
    </div>
  );
}
