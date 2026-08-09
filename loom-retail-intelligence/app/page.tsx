"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Boxes, LineChart, Radar, Store } from "lucide-react";
import { LoomMark } from "@/components/logo";
import { Button } from "@/components/ui/button";

const fade = (d: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.16, 1, 0.3, 1] as const },
});

const OUTCOMES = [
  { v: "11.2%", l: "Forecast error (MAPE)", s: "down from 23.6% on legacy" },
  { v: "−31%", l: "End-of-season markdowns", s: "less unsold, fuller price" },
  { v: "−2.4pp", l: "Return rate", s: "sizing guidance at PDP" },
  { v: "8,000", l: "SKUs planned live", s: "POS · e-comm · WMS feeds" },
];

const PILLARS = [
  {
    icon: Boxes,
    name: "Demand Planning",
    href: "/flow",
    line: "SKU-store forecasts with recommended buys and replenishment, tuned to service level and markdown risk.",
  },
  {
    icon: Radar,
    name: "Market Signals",
    href: "/signal",
    line: "Competitor pricing, launches and web-scraped trend signals surfaced as ranked, actionable moves.",
  },
  {
    icon: Store,
    name: "Store Operations",
    href: "/floor",
    line: "Real-time stock lookup, transfers and fit guidance in the hands of associates on the floor.",
  },
  {
    icon: LineChart,
    name: "Impact Reporting",
    href: "/financial",
    line: "Model accuracy, adoption and the rupee value delivered — reported, not asserted.",
  },
];

/** Signature: a woven band — warp verticals crossed by two signal wefts. */
function WeaveHero() {
  const warp = Array.from({ length: 26 }, (_, i) => 20 + i * 24);
  return (
    <svg viewBox="0 0 660 220" className="h-full w-full" fill="none" aria-hidden>
      {warp.map((x, i) => (
        <motion.line
          key={x}
          x1={x}
          y1={16}
          x2={x}
          y2={204}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={1}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3 + i * 0.015 }}
        />
      ))}
      <motion.path
        d="M8 84 C120 44, 200 128, 330 96 S560 40, 652 92"
        stroke="#2F5BEA"
        strokeWidth={3}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M8 150 C130 190, 210 118, 340 152 S560 196, 652 140"
        stroke="#0E9F97"
        strokeWidth={3}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
      {[
        { cx: 330, cy: 96, c: "#2F5BEA" },
        { cx: 340, cy: 152, c: "#0E9F97" },
      ].map((d, i) => (
        <motion.circle
          key={i}
          cx={d.cx}
          cy={d.cy}
          r={4.5}
          fill={d.c}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.4 + i * 0.15, type: "spring", stiffness: 300 }}
        />
      ))}
    </svg>
  );
}

export default function Landing() {
  return (
    <main className="relative min-h-screen overflow-hidden ink-canvas">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-[0.4]" />

      <motion.header
        {...fade(0)}
        className="relative z-10 mx-auto flex max-w-[1200px] items-center justify-between px-6 py-6"
      >
        <div className="flex items-center gap-3">
          <LoomMark light className="h-9 w-9" />
          <div className="leading-tight">
            <div className="font-display text-[17px] font-bold tracking-tight text-white">Loom</div>
            <div className="label-xs text-white/45">Demand &amp; Retail Intelligence</div>
          </div>
        </div>
        <Link href="/dashboard">
          <Button size="sm" className="bg-white text-ink hover:bg-white/90">
            Open workspace <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </motion.header>

      <section className="relative z-10 mx-auto max-w-[1200px] px-6 pb-8 pt-10 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div {...fade(0.05)} className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              <span className="text-[11px] font-medium text-white/70">Built for fashion retail planning</span>
            </motion.div>
            <motion.h1
              {...fade(0.12)}
              className="font-display text-[40px] font-extrabold leading-[1.05] tracking-tight text-white lg:text-[52px]"
            >
              Plan demand and read the market
              <span className="text-brand"> in one workspace.</span>
            </motion.h1>
            <motion.p {...fade(0.2)} className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65">
              Loom turns POS, e-commerce and warehouse data into SKU-level forecasts, ranked market
              signals and floor-ready actions — so planners buy sharper, mark down less and lose fewer returns.
            </motion.p>
            <motion.div {...fade(0.28)} className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/dashboard">
                <Button size="lg" className="bg-brand text-white hover:bg-brand-ink">
                  Open workspace <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/flow">
                <Button size="lg" variant="outline" className="border-white/20 bg-white/[0.04] text-white hover:bg-white/[0.09] hover:text-white">
                  See demand planning
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div {...fade(0.22)} className="relative">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 shadow-exec backdrop-blur-sm">
              <div className="mb-3 flex items-center justify-between">
                <span className="label-xs text-white/45">Forecast vs. actual · knitwear</span>
                <span className="text-[10px] font-medium text-signal">MAPE 11.2%</span>
              </div>
              <div className="h-[220px]">
                <WeaveHero />
              </div>
              <div className="mt-2 flex items-center gap-4 text-[10px] text-white/45">
                <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-brand" /> Loom forecast</span>
                <span className="flex items-center gap-1.5"><span className="h-1.5 w-3 rounded-full bg-signal" /> Actual demand</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div {...fade(0.4)} className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.06] lg:grid-cols-4">
          {OUTCOMES.map((o) => (
            <div key={o.l} className="bg-ink-deep/60 px-5 py-5 backdrop-blur-sm">
              <div className="font-display text-[28px] font-bold tracking-tight text-white">{o.v}</div>
              <div className="mt-1 text-[12px] font-semibold text-white/80">{o.l}</div>
              <div className="mt-0.5 text-[11px] text-white/45">{o.s}</div>
            </div>
          ))}
        </motion.div>
      </section>

      <section className="relative z-10 mx-auto max-w-[1200px] px-6 pb-20 pt-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={p.name} {...fade(0.45 + i * 0.06)}>
                <Link
                  href={p.href}
                  className="group flex h-full flex-col rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 transition-colors hover:border-brand/40 hover:bg-white/[0.06]"
                >
                  <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-brand/15 ring-1 ring-inset ring-brand/25">
                    <Icon className="h-[18px] w-[18px] text-[#6E8CF5]" />
                  </div>
                  <div className="font-display text-[15px] font-bold text-white">{p.name}</div>
                  <p className="mt-1.5 flex-1 text-[12px] leading-relaxed text-white/55">{p.line}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-white/70 group-hover:text-white">
                    Open <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
