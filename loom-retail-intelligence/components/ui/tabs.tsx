"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  active,
  onChange,
  className,
  size = "default",
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
  size?: "default" | "sm";
}) {
  const id = React.useId();
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-lg border border-black/[0.07] bg-surface p-1",
        className
      )}
    >
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={cn(
              "relative rounded-md font-semibold transition-colors",
              size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-[12px]",
              isActive ? "text-ink" : "text-muted/70 hover:text-ink"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={`tab-${id}`}
                className="absolute inset-0 rounded-md bg-white shadow-sm"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
