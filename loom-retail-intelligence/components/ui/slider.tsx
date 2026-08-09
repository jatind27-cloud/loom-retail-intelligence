"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  className,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}) {
  const percent = ((value - min) / (max - min)) * 100;
  return (
    <div className={cn("relative flex h-6 w-full items-center", className)}>
      <div className="absolute h-1.5 w-full rounded-full bg-black/[0.09]" />
      <div
        className="absolute h-1.5 rounded-full bg-brand transition-[width] duration-100"
        style={{ width: `${percent}%` }}
      />
      <div
        className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-white shadow-md transition-[left] duration-100"
        style={{ left: `${percent}%` }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute h-6 w-full cursor-pointer opacity-0"
      />
    </div>
  );
}
