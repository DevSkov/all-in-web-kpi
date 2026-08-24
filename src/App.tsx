import { useEffect, useMemo, useState } from "react";

import { BreakEvenCards } from "@/components/break-even-cards";
import { CustomerProfitCard } from "@/components/customer-profit-card";
import { Funnel } from "@/components/funnel";
import { Glossary } from "@/components/glossary";
import { InputPanel } from "@/components/input-panel";
import { KpiGrid } from "@/components/kpi-grid";
import { PageHeader } from "@/components/page-header";
import { PlCard } from "@/components/pl-card";
import { ScalingChart } from "@/components/scaling-chart";
import { Shell } from "@/components/shell";
import { calculate, scalingRows, type Inputs } from "@/lib/economics";
import { formatDkk } from "@/lib/format";
import { emptyInputs, loadInputs, saveInputs } from "@/lib/storage";

export default function App() {
  const [inputs, setInputs] = useState<Inputs>(() => loadInputs());

  useEffect(() => {
    saveInputs(inputs);
  }, [inputs]);

  function resetInputs() {
    setInputs(emptyInputs());
  }

  const result = useMemo(() => calculate(inputs), [inputs]);
  const rows = useMemo(() => scalingRows(inputs), [inputs]);

  return (
    <Shell onReset={resetInputs}>
      <div className="mx-auto grid w-full max-w-[1500px] gap-5">
        <PageHeader
          copy="Indtast dine tal og se om annonceringen tjener penge. Alle felter hænger sammen: budget, Meta-leadpris, leadpris til All-in-Web, lukkerate og omkostninger regner live."
          eyebrow="Markedsføringsøkonomi"
          title="Break-even"
        >
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border border-line bg-paper-soft p-4">
              <p className="text-xs font-black uppercase text-muted">Status</p>
              <p className="mt-2 font-black text-ink">
                {result.aboveBreakEven ? "Tjener penge" : "Taber penge"}
              </p>
            </div>
            <div className="rounded-[var(--radius-card)] border border-line bg-ink p-4 text-white">
              <p className="text-xs font-black uppercase text-white/70">Overskud</p>
              <p className="mt-2 font-black">{formatDkk(result.profit)}</p>
            </div>
          </div>
        </PageHeader>

        <InputPanel
          inputs={inputs}
          onChange={setInputs}
          onReset={resetInputs}
        />
        <Funnel inputs={inputs} result={result} />
        <KpiGrid result={result} />
        <CustomerProfitCard inputs={inputs} result={result} />

        <section className="grid gap-4 xl:grid-cols-[1fr_420px]">
          <PlCard inputs={inputs} result={result} />
          <BreakEvenCards result={result} />
        </section>

        <ScalingChart rows={rows} />
        <Glossary />
      </div>
    </Shell>
  );
}
