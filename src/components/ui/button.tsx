import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type ButtonVariant = "dark" | "light" | "outline" | "ghost";

const variantClassName: Record<ButtonVariant, string> = {
  dark: "border-ink bg-ink text-white hover:bg-jet",
  light: "border-white bg-white text-ink hover:bg-paper-soft",
  outline: "border-ink bg-transparent text-ink hover:bg-white",
  ghost:
    "border-transparent bg-transparent text-muted-strong hover:bg-black/[0.06] hover:text-ink",
};

export function Button({
  className,
  variant = "dark",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={cn(
        "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-bold transition duration-200 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50",
        variantClassName[variant],
        className,
      )}
      {...props}
    />
  );
}
