"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Boxes,
  CircleDot,
  Command,
  Globe,
  LayoutDashboard,
  LineChart,
  Radar,
  RefreshCw,
  Ruler,
  Search,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LoomWordmark } from "@/components/logo";
import { Badge } from "@/components/ui/badge";

export const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, group: "Plan" },
  { href: "/flow", label: "Demand Planning", icon: Boxes, group: "Plan" },
  { href: "/signal", label: "Market Signals", icon: Radar, group: "Sense" },
  { href: "/scout", label: "Competitor Scout", icon: Globe, group: "Sense" },
  { href: "/floor", label: "Store Ops", icon: Store, group: "Operate" },
  { href: "/fit", label: "Fit & Returns", icon: Ruler, group: "Operate" },
  { href: "/performance", label: "Model Reporting", icon: BarChart3, group: "Measure" },
  { href: "/financial", label: "Business Impact", icon: LineChart, group: "Measure" },
];

const GROUPS = ["Plan", "Sense", "Operate", "Measure"];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-white/[0.06] bg-ink-deep lg:flex">
      <div className="flex h-16 items-center border-b border-white/[0.06] px-5 weave-paper">
        <LoomWordmark light compact />
      </div>

      <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 py-4">
        {GROUPS.map((g) => (
          <div key={g} className="mb-5">
            <div className="px-3 pb-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/30">
              {g}
            </div>
            <div className="space-y-0.5">
              {NAV.filter((n) => n.group === g).map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-2.5 rounded-md px-3 py-[7px] text-[12.5px] font-medium transition-colors",
                      active ? "text-white" : "text-white/55 hover:bg-white/[0.05] hover:text-white/90"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-md bg-brand/[0.20] ring-1 ring-inset ring-brand/40"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <Icon
                      className={cn(
                        "relative z-10 h-[15px] w-[15px] shrink-0",
                        active ? "text-brand" : "text-white/40 group-hover:text-white/70"
                      )}
                      style={active ? { color: "#6E8CF5" } : undefined}
                    />
                    <span className="relative z-10 truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-4">
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/40">
              Data sync
            </span>
            <RefreshCw className="h-3 w-3 text-signal" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="font-display text-[13px] font-semibold text-white">Live</span>
            <span className="text-[10px] text-white/40">· POS, e-comm, WMS</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-white/45">
            <CircleDot className="h-2.5 w-2.5 text-good" />
            8,000 SKUs · updated 4 min ago
          </div>
        </div>
      </div>
    </aside>
  );
}

export function Topbar() {
  const pathname = usePathname();
  const current = NAV.find((n) => n.href === pathname);
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-black/[0.07] bg-white/85 px-5 backdrop-blur-xl lg:px-8">
      <div className="flex items-center gap-3">
        <div className="lg:hidden">
          <LoomWordmark compact />
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <span className="label-xs">AW&rsquo;26 plan</span>
          <span className="text-black/15">/</span>
          <span className="font-display text-[13px] font-semibold text-ink">
            {current?.label ?? "Workspace"}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="hidden items-center gap-2 rounded-md border border-black/[0.08] bg-surface px-2.5 py-1.5 md:flex">
          <Search className="h-3.5 w-3.5 text-muted/50" />
          <span className="text-[12px] text-muted/50">Search SKUs, stores, signals</span>
          <kbd className="ml-6 rounded border border-black/10 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-muted/60">
            <Command className="mb-0.5 inline h-2.5 w-2.5" />K
          </kbd>
        </div>
        <Badge variant="success" className="hidden sm:inline-flex">
          <Activity className="h-2.5 w-2.5" /> 41 models live
        </Badge>
        <div className="flex items-center gap-2.5 rounded-md border border-black/[0.08] bg-white py-1 pl-1 pr-3">
          <div className="grid h-7 w-7 place-items-center rounded bg-ink text-[11px] font-semibold text-white">
            PN
          </div>
          <div className="hidden leading-tight sm:block">
            <div className="text-[12px] font-semibold">Priya Nair</div>
            <div className="text-[10px] text-muted/60">Demand Planning Lead</div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  right,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="h-1 w-6 rounded-full bg-brand" />
          <span className="label-xs text-brand">{eyebrow}</span>
        </div>
        <h1 className="font-display text-[26px] font-bold leading-tight tracking-tight text-ink">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted/90">{subtitle}</p>
        )}
      </div>
      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  );
}

export function Footnote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 border-t border-black/[0.07] pt-3 text-[10.5px] leading-relaxed text-muted/60">
      {children}
    </p>
  );
}
