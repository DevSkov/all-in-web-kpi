import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { Economics, Inputs } from "@/lib/economics";
import { formatDkk, formatPct } from "@/lib/format";

export function CustomerProfitCard({
  inputs,
  result,
}: {
  inputs: Inputs;
  result: Economics;
}) {
  const rows = [
    { label: "Omsætning per kunde", value: formatDkk(inputs.aov, 2), tone: "revenue" as const },
    { label: "Meta per kunde", value: formatDkk(result.metaPerCustomer, 2), tone: "cost" as const },
    {
      label: "All-in-Web per kunde",
      value: formatDkk(result.feePerCustomer, 2),
      tone: "cost" as const,
    },
    {
      label: "Omkostning per kunde",
      value: formatDkk(inputs.costPerCustomer, 2),
      tone: "cost" as const,
    },
    {
      label: "Fortjeneste per kunde",
      value: formatDkk(result.profitPerCustomer, 2),
      tone: (result.profitPerCustomer ?? 0) >= 0 ? ("profit" as const) : ("loss" as const),
    },
  ];

  return (
    <Card className="p-5">
      <p className="text-xs font-black uppercase text-phthalo">Per kunde</p>
      <h2 className="display-font mt-1 text-2xl font-bold uppercase">Hvad tjener du på én kunde</h2>
      <p className="mt-2 text-sm font-semibold leading-6 text-muted">
        Omsætning minus Meta-leadpris, leadpris til All-in-Web og omkostning — fordelt på én
        lukket kunde. Meta og All-in-Web divideres med lukkeraten, fordi det koster flere leads
        at få én kunde.
      </p>

      <div className="mt-5 grid gap-2">
        {rows.map((row) => (
          <div
            className={cn(
              "flex items-center justify-between gap-3 rounded-[var(--radius-card)] px-3 py-3",
              row.tone === "revenue" && "bg-[#edf7f3]",
              row.tone === "cost" && "bg-paper-soft",
              row.tone === "profit" && "bg-ink text-white",
              row.tone === "loss" && "bg-red-50 text-red-900",
            )}
            key={row.label}
          >
            <span className="text-sm font-black">{row.label}</span>
            <strong className="text-sm">{row.value}</strong>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs font-semibold leading-5 text-muted">
        {formatDkk(inputs.aov, 2)} − {formatDkk(result.metaPerCustomer, 2)} −{" "}
        {formatDkk(result.feePerCustomer, 2)} − {formatDkk(inputs.costPerCustomer, 2)} ={" "}
        {formatDkk(result.profitPerCustomer, 2)}
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <div className="rounded-[var(--radius-card)] border border-line bg-paper-soft px-3 py-3">
          <p className="text-xs font-black uppercase text-muted-strong">DB per kunde</p>
          <strong className="display-font mt-2 block text-2xl font-bold leading-none">
            {formatPct(result.dbGrad)}
          </strong>
        </div>
        <div className="rounded-[var(--radius-card)] border border-line bg-paper-soft px-3 py-3">
          <p className="text-xs font-black uppercase text-muted-strong">DB i kroner</p>
          <strong className="display-font mt-2 block text-2xl font-bold leading-none">
            {formatDkk(result.dbPerCustomer, 2)}
          </strong>
        </div>
      </div>
      <p className="mt-3 text-xs font-semibold leading-5 text-muted">
        Dækningsbidraget er fortjenesten før Meta: omsætning minus All-in-Web og kundeomkostning,
        i procent af omsætningen per kunde.
      </p>
    </Card>
  );
}
