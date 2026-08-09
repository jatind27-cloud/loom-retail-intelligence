"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Counter } from "@/components/counter";

export function StatCard({
  label,
  value,
  prefix,
  suffix,
  decimals = 0,
  delta,
  deltaTone = "up",
  sub,
  icon: Icon,
  index = 0,
  accent = false,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  deltaTone?: "up" | "down" | "flat";
  sub?: string;
  icon?: LucideIcon;
  index?: number;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift",
        accent ? "border-brand/30 bg-gradient-to-b from-brand-soft/60 to-white" : "border-black/[0.07]"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="label-xs leading-tight">{label}</span>
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-brand/70" />}
      </div>
      <div className="mt-2.5 flex items-baseline gap-2">
        <span className="font-display text-[24px] font-semibold tracking-tight tabular text-ink">
          <Counter to={value} prefix={prefix} suffix={suffix} decimals={decimals} delay={index * 0.06} />
        </span>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 text-[11px] font-semibold",
              deltaTone === "up" && "text-good",
              deltaTone === "down" && "text-danger",
              deltaTone === "flat" && "text-muted/60"
            )}
          >
            {deltaTone === "up" && <ArrowUpRight className="h-3 w-3" />}
            {deltaTone === "down" && <ArrowDownRight className="h-3 w-3" />}
            {delta}
          </span>
        )}
      </div>
      {sub && <div className="mt-1 text-[11px] leading-snug text-muted/65">{sub}</div>}
      <div className="absolute inset-x-0 bottom-0 h-[2px] scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
    </motion.div>
  );
}

export function Panel({
  title,
  desc,
  right,
  children,
  className,
  pad = true,
}: {
  title: string;
  desc?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  pad?: boolean;
}) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl border border-black/[0.07] bg-white shadow-card",
        className
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-black/[0.06] px-5 py-3.5">
        <div>
          <h2 className="font-display text-[14px] font-semibold tracking-tight text-ink">
            {title}
          </h2>
          {desc && <p className="mt-0.5 text-[11.5px] leading-snug text-muted/70">{desc}</p>}
        </div>
        {right && <div className="flex items-center gap-2">{right}</div>}
      </header>
      <div className={cn(pad && "p-5")}>{children}</div>
    </section>
  );
}

export function Metric({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "good" | "bad";
}) {
  return (
    <div className="rounded-lg border border-black/[0.06] bg-surface/70 px-3 py-2.5">
      <div className="label-xs">{label}</div>
      <div
        className={cn(
          "mt-1 font-display text-[16px] font-semibold tabular",
          tone === "good" && "text-good",
          tone === "bad" && "text-danger"
        )}
      >
        {value}
      </div>
    </div>
  );
}
