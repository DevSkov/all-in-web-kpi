import { ArrowRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import type { Economics, Inputs } from "@/lib/economics";
import { formatDkk, formatNumber, formatPct } from "@/lib/format";

export function Funnel({ inputs, result }: { inputs: Inputs; result: Economics }) {
  const steps = [
    { label: "Meta-budget", value: formatDkk(inputs.metaBudget) },
    { label: "Leads", value: formatNumber(result.leads, 0) },
    { label: "Lukket kunder", value: formatNumber(result.customers, 1) },
    { label: "Omsætning", value: formatDkk(result.revenue) },
  ];

  return (
    <section className="grid gap-3 md:grid-cols-4">
      {steps.map((step, index) => (
        <Card className="relative p-4" key={step.label}>
          <p className="text-xs font-black uppercase text-muted-strong">{step.label}</p>
          <strong className="display-font mt-6 block text-2xl font-bold leading-none">
            {step.value}
          </strong>
          {index === 1 ? (
            <p className="mt-3 text-xs font-semibold text-muted">
              Budget / leadpris · lukkerate {formatPct(inputs.closeRate)}
            </p>
          ) : null}
          {index < steps.length - 1 ? (
            <ArrowRight className="absolute top-4 right-4 hidden size-4 text-phthalo md:block" />
          ) : null}
        </Card>
      ))}
    </section>
  );
}
