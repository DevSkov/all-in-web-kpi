import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DEMO_INPUTS, type Inputs } from "@/lib/economics";

const fields: Array<{
  key: keyof Inputs;
  label: string;
  hint: string;
  suffix: string;
  asPercent?: boolean;
}> = [
  {
    key: "metaBudget",
    label: "Meta-budget",
    hint: "Det annoncebudget, du allerede har valgt at bruge i måneden.",
    suffix: "kr",
  },
  {
    key: "leadPrice",
    label: "Leadpris",
    hint: "Samlet pris per lead. Budget divideret med leadpris giver antal leads.",
    suffix: "kr",
  },
  {
    key: "closeRate",
    label: "Lukkerate",
    hint: "Andel af leads der bliver til betalende kunder.",
    suffix: "%",
    asPercent: true,
  },
  {
    key: "aov",
    label: "Gns. omsætning per kunde",
    hint: "Hvad en gennemsnitlig kunde omsætter for.",
    suffix: "kr",
  },
  {
    key: "otherCosts",
    label: "Andre udgifter",
    hint: "Øvrige markedsføringsomkostninger i måneden, ved siden af leadprisen — fx bureau, tools eller content.",
    suffix: "kr",
  },
  {
    key: "costPerCustomer",
    label: "Gns. omkostning per kunde",
    hint: "Variable omkostninger ved at levere til en lukket kunde.",
    suffix: "kr",
  },
];

export function InputPanel({
  inputs,
  onChange,
  onReset,
}: {
  inputs: Inputs;
  onChange: (next: Inputs) => void;
  onReset: () => void;
}) {
  return (
    <Card className="p-5">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase text-phthalo">Dine tal</p>
          <h2 className="display-font mt-1 text-2xl font-bold uppercase">Input</h2>
        </div>
        <Button onClick={onReset} type="button" variant="outline">
          <RotateCcw className="size-4" />
          Nulstil
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {fields.map((field) => {
          const raw = inputs[field.key];
          const display = field.asPercent ? raw * 100 : raw;

          return (
            <label className="grid gap-2" key={field.key}>
              <span className="text-xs font-black uppercase text-muted-strong">{field.label}</span>
              <span className="relative">
                <Input
                  className="pr-12"
                  inputMode="decimal"
                  min={0}
                  onChange={(event) => {
                    const nextValue = Number(event.target.value);
                    const stored = field.asPercent ? nextValue / 100 : nextValue;
                    onChange({
                      ...inputs,
                      [field.key]: Number.isFinite(stored) ? stored : 0,
                    });
                  }}
                  step={field.asPercent ? 0.1 : 1}
                  type="number"
                  value={Number.isFinite(display) ? display : ""}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-xs font-black uppercase text-muted">
                  {field.suffix}
                </span>
              </span>
              <span className="text-xs font-semibold leading-5 text-muted">{field.hint}</span>
            </label>
          );
        })}
      </div>

      <p className="mt-5 text-xs font-semibold text-muted">
        Demo-udgangspunkt: {DEMO_INPUTS.metaBudget.toLocaleString("da-DK")} kr. Meta,{" "}
        {DEMO_INPUTS.leadPrice} kr. leadpris, {DEMO_INPUTS.closeRate * 100} % lukkerate.
      </p>
    </Card>
  );
}
