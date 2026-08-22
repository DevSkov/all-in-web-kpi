import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "focus-ring min-h-11 w-full rounded-[var(--radius-card)] border border-line bg-white px-3 text-sm text-ink placeholder:text-muted",
        className,
      )}
      {...props}
    />
  );
}
