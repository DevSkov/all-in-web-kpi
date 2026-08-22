import { ArrowDown, ArrowUp } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { Economics } from "@/lib/economics";
import { formatDkk, formatPct, formatRoas } from "@/lib/format";

export function KpiGrid({ result }: { result: Economics }) {
  const kpis = [
    {
      label: "Overskud",
      value: formatDkk(result.profit),
      delta: result.aboveBreakEven ? "Over break-even" : "Under break-even",
      tone: result.aboveBreakEven ? "positive" : "warning",
    },
    {
      label: "ROAS",
      value: formatRoas(result.roas),
      delta: "Omsætning / Meta",
      tone: result.aboveBreakEven ? "positive" : "neutral",
    },
    {
      label: "CAC",
      value: formatDkk(result.cac),
      delta: "Alle omk. per kunde",
      tone: "neutral",
    },
    {
      label: "Sikkerhedsmargin",
      value: formatPct(result.safetyMargin),
      delta: "Leads kan falde så meget",
      tone: (result.safetyMargin ?? 0) >= 0 ? "positive" : "warning",
    },
  ] as const;

  return (
    <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => (
        <Card className="p-4" key={kpi.label}>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-black uppercase text-muted-strong">{kpi.label}</p>
            <span
              className={cn(
                "inline-flex min-h-7 items-center gap-1 rounded-full border px-2 text-xs font-black",
                kpi.tone === "positive" && "border-phthalo/20 bg-[#edf7f3] text-phthalo",
                kpi.tone === "warning" && "bg-red-50 text-red-900",
                kpi.tone === "neutral" && "border-line bg-paper-soft text-muted-strong",
              )}
            >
              {kpi.tone === "warning" ? (
                <ArrowDown className="size-3" />
              ) : (
                <ArrowUp className="size-3" />
              )}
              {kpi.delta}
            </span>
          </div>
          <strong className="display-font mt-7 block text-3xl font-bold leading-none">
            {kpi.value}
          </strong>
        </Card>
      ))}
    </section>
  );
}
