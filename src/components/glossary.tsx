import { Card } from "@/components/ui/card";

const terms = [
  {
    term: "Leadpris",
    meaning:
      "Samlet pris per lead. Antal leads er Meta-budget divideret med leadpris.",
  },
  {
    term: "Andre udgifter",
    meaning:
      "Øvrige markedsføringsomkostninger i måneden ved siden af leadprisen — fx bureau, tools eller content.",
  },
  {
    term: "ROAS",
    meaning: "Omsætning divideret med Meta-budget. 8,125× betyder, at du får budgettet 8,125 gange igen.",
  },
  {
    term: "CAC",
    meaning:
      "Alle omkostninger (Meta + andre udgifter + kundeomkostning) per lukket kunde.",
  },
  {
    term: "DB per lead",
    meaning:
      "Omsætning per lead minus variable kundeomkostninger per lead. Meta og andre udgifter holdes ude, fordi de allerede er valgt.",
  },
  {
    term: "Overskud",
    meaning: "Omsætning minus Meta-budget, andre udgifter og omkostninger per kunde.",
  },
  {
    term: "Sikkerhedsmargin",
    meaning: "Hvor meget lead-antallet kan falde, før du rammer break-even og begynder at tabe penge.",
  },
];

export function Glossary() {
  return (
    <Card className="p-5">
      <p className="text-xs font-black uppercase text-phthalo">Ordbog</p>
      <h2 className="display-font mt-1 text-2xl font-bold uppercase">Sådan læser du tallene</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {terms.map((item) => (
          <div
            className="rounded-[var(--radius-card)] border border-line bg-paper-soft p-4"
            key={item.term}
          >
            <p className="text-sm font-black text-ink">{item.term}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{item.meaning}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
