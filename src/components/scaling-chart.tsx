import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import type { ScalingRow } from "@/lib/economics";
import { formatDkk, formatNumber } from "@/lib/format";

export function ScalingChart({ rows }: { rows: ScalingRow[] }) {
  const chartData = rows.map((row) => ({
    budget: row.budget,
    overskud: row.profit ?? 0,
  }));

  return (
    <Card className="p-5">
      <div className="mb-5">
        <p className="text-xs font-black uppercase text-phthalo">Skalering</p>
        <h2 className="display-font mt-1 text-2xl font-bold uppercase">Hvis budgettet ændres</h2>
        <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-muted">
          Samme leadpris, lukkerate og omkostninger. Syv trin omkring dit nuværende budget — i
          demoen er det 4.000 til 10.000 kr.
        </p>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer height="100%" width="100%">
          <LineChart data={chartData}>
            <CartesianGrid stroke="rgba(12,21,25,0.08)" vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="budget"
              tickFormatter={(value: number) => formatNumber(value, 0)}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              tickFormatter={(value: number) => formatNumber(value, 0)}
              tickLine={false}
              width={64}
            />
            <Tooltip
              contentStyle={{
                border: "1px solid rgba(12,21,25,0.12)",
                borderRadius: 8,
                boxShadow: "0 18px 50px rgba(12,21,25,0.14)",
              }}
              formatter={(value) => formatDkk(typeof value === "number" ? value : null, 2)}
              labelFormatter={(value) => `Budget ${formatDkk(Number(value))}`}
            />
            <ReferenceLine
              stroke="rgba(159,45,32,0.45)"
              strokeDasharray="4 4"
              y={0}
            />
            <Line
              dataKey="overskud"
              dot={{ r: 4, fill: "#044337" }}
              stroke="#044337"
              strokeWidth={3}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs font-black uppercase text-muted-strong">
              <th className="py-3 pr-3">Meta-budget</th>
              <th className="py-3 pr-3">Leads</th>
              <th className="py-3 pr-3">Kunder</th>
              <th className="py-3 pr-3">Omsætning</th>
              <th className="py-3 pr-3">Omkostninger i alt</th>
              <th className="py-3">Overskud</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                className={cn(
                  "border-b border-line/70",
                  row.isCurrent && "bg-[#edf7f3] font-black",
                )}
                key={row.budget}
              >
                <td className="py-3 pr-3">{formatDkk(row.budget)}</td>
                <td className="py-3 pr-3">{formatNumber(row.leads, 0)}</td>
                <td className="py-3 pr-3">{formatNumber(row.customers, 0)}</td>
                <td className="py-3 pr-3">{formatDkk(row.revenue, 2)}</td>
                <td className="py-3 pr-3">{formatDkk(row.totalCosts, 2)}</td>
                <td className="py-3">{formatDkk(row.profit, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
