import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-brand/25 bg-brand-soft text-brand-ink",
        neutral: "border-black/10 bg-surface text-muted",
        dark: "border-transparent bg-ink text-white",
        success: "border-good/25 bg-good/10 text-good",
        warn: "border-warn/30 bg-warn/10 text-[#8a6800]",
        risk: "border-danger/25 bg-danger/10 text-danger",
        outline: "border-black/15 bg-transparent text-muted",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
