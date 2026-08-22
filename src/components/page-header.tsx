import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function PageHeader({
  eyebrow,
  title,
  copy,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "rounded-[var(--radius-card)] border border-line bg-white p-5 md:p-6",
        className,
      )}
    >
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-start">
        <div>
          <p className="text-xs font-black uppercase text-phthalo">{eyebrow}</p>
          <h1 className="display-font mt-2 text-4xl font-bold uppercase leading-none md:text-6xl">
            {title}
          </h1>
          {copy ? <p className="mt-3 max-w-2xl text-muted-strong">{copy}</p> : null}
        </div>
        {children ? <div className="xl:min-w-[360px]">{children}</div> : null}
      </div>
    </header>
  );
}
