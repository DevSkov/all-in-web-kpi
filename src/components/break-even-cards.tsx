import { Card } from "@/components/ui/card";
import type { Economics } from "@/lib/economics";
import { formatDkk, formatNumber, formatPct } from "@/lib/format";

export function BreakEvenCards({ result }: { result: Economics }) {
  const cards = [
    {
      question: "Hvor høj kan leadprisen blive, før budgettet ikke længere køber nok leads til break-even?",
      value: formatDkk(result.maxLeadPrice, 2),
      copy: "Det er dækningsbidraget per lead efter All-in-Webs leadpris. Alt derover betyder, at Meta-budgettet ikke længere kan købe nok leads til at gå i nul.",
    },
    {
      question:
        "Hvor mange leads skal jeg have ind, for at dække det marketingforbrug jeg allerede har valgt?",
      value: `${formatNumber(result.breakEvenLeads, 2)} leads`,
      copy: `Omsætning per lead ${formatDkk(result.revenuePerLead, 2)}, variabel omk. ${formatDkk(result.variablePerLead, 2)}, DB ${formatDkk(result.dbPerLead, 2)} — break-even i kroner ${formatDkk(result.breakEvenKroner, 2)}`,
    },
    {
      question: "Hvor lav må lukkeraten blive, før du taber penge?",
      value: formatPct(result.breakEvenCloseRate),
      copy: `Det er den lukkerate, hvor overskuddet rammer nul med det valgte budget. Leads-antallet kunne falde med ${formatPct(result.safetyMargin)}, før du taber penge.`,
    },
  ];

  return (
    <div className="grid gap-4">
      <Card className="bg-ink p-5 text-white">
        <p className="text-xs font-black uppercase text-white/70">Break-even</p>
        <h2 className="display-font mt-3 text-2xl font-bold uppercase">
          Alt derover er fortjeneste
        </h2>
        <p className="mt-4 text-sm leading-6 text-white/80">
          Tjener eller taber du penge — alt over break-even er ren fortjeneste, alt derunder
          betyder underskud.
        </p>
      </Card>

      {cards.map((card) => (
        <Card className="p-5" key={card.question}>
          <p className="text-xs font-black uppercase text-phthalo">Indsigt</p>
          <p className="mt-2 text-sm font-semibold leading-6 text-muted-strong">{card.question}</p>
          <strong className="display-font mt-4 block text-3xl font-bold leading-none">
            {card.value}
          </strong>
          <p className="mt-3 text-sm leading-6 text-muted">{card.copy}</p>
        </Card>
      ))}
    </div>
  );
}
