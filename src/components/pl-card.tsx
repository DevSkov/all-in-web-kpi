import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { Economics, Inputs } from "@/lib/economics";
import { formatDkk } from "@/lib/format";

export function PlCard({ inputs, result }: { inputs: Inputs; result: Economics }) {
  const rows = [
    { label: "Omsætning i måneden", value: result.revenue, tone: "revenue" },
    { label: "Meta-budget", value: inputs.metaBudget, tone: "cost" },
    { label: "Leadpris til All-in-Web", value: result.fee, tone: "cost" },
    { label: "Omkostninger per kunde", value: result.variable, tone: "cost" },
    { label: "Overskud", value: result.profit, tone: result.aboveBreakEven ? "profit" : "loss" },
  ] as const;

  const chartData = [
    { name: "Omsætning", beløb: result.revenue ?? 0 },
    { name: "Meta", beløb: inputs.metaBudget },
    { name: "All-in-Web", beløb: result.fee ?? 0 },
    { name: "Kundeomk.", beløb: result.variable ?? 0 },
    { name: "Overskud", beløb: result.profit ?? 0 },
  ];

  return (
    <Card className="p-5">
      <p className="text-xs font-black uppercase text-phthalo">Resultat</p>
      <h2 className="display-font mt-1 text-2xl font-bold uppercase">Månedens økonomi</h2>
      <p className="mt-2 text-sm font-semibold text-muted">
        Omsætning minus Meta-budget, leadpris til All-in-Web og omkostninger per kunde.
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
            <strong className="text-sm">{formatDkk(row.value)}</strong>
          </div>
        ))}
      </div>

      <div className="mt-6 h-[220px]">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart data={chartData}>
            <CartesianGrid stroke="rgba(12,21,25,0.08)" vertical={false} />
            <XAxis axisLine={false} dataKey="name" tickLine={false} />
            <YAxis axisLine={false} tickLine={false} width={56} />
            <Tooltip
              contentStyle={{
                border: "1px solid rgba(12,21,25,0.12)",
                borderRadius: 8,
                boxShadow: "0 18px 50px rgba(12,21,25,0.14)",
              }}
              formatter={(value) => formatDkk(typeof value === "number" ? value : null)}
            />
            <Bar dataKey="beløb" fill="#044337" radius={[8, 8, 2, 2]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
