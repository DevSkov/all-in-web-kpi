import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-line bg-white shadow-[0_10px_30px_rgba(12,21,25,0.04)]",
        className,
      )}
      {...props}
    />
  );
}
