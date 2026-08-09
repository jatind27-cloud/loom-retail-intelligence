import { cn } from "@/lib/utils";

/** Woven mark: warp threads crossed by two weft signal-lines (planning-blue). */
export function LoomMark({ className, light = false }: { className?: string; light?: boolean }) {
  const warp = light ? "rgba(255,255,255,0.42)" : "rgba(15,27,45,0.34)";
  const plate = light ? "rgba(255,255,255,0.08)" : "#EAF0FE";
  return (
    <svg viewBox="0 0 32 32" className={cn("h-7 w-7", className)} fill="none" aria-hidden>
      <rect x="1" y="1" width="30" height="30" rx="8" fill={plate} />
      <path d="M8 7v18M13 7v18M18 7v18M23 7v18" stroke={warp} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M5 12c4.5 0 4.5 3.4 9 3.4S18.5 12 23 12s4.5 3.4 4.5 3.4" stroke="#2F5BEA" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M5 19.6c4.5 0 4.5 3.4 9 3.4s4.5-3.4 9-3.4 4.5 3.4 4.5 3.4" stroke="#0E9F97" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function LoomWordmark({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <LoomMark light={light} className={compact ? "h-7 w-7" : "h-8 w-8"} />
      <div className="leading-none">
        <div
          className={cn(
            "font-display font-bold tracking-tight",
            compact ? "text-[15px]" : "text-[17px]",
            light ? "text-white" : "text-ink"
          )}
        >
          Loom
        </div>
        {!compact && (
          <div className={cn("mt-1 label-xs", light && "text-white/50")}>
            Demand &amp; Retail Intelligence
          </div>
        )}
      </div>
    </div>
  );
}
