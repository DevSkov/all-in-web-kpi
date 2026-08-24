import { Card } from "@/components/ui/card";

const terms = [
  {
    term: "Leadpris (Meta)",
    meaning:
      "Hvad et lead koster i Meta. Antal leads er Meta-budget divideret med denne leadpris.",
  },
  {
    term: "Leadpris til All-in-Web",
    meaning:
      "Hvad du betaler All-in-Web per leveret lead. Den lægges oven i Meta-annoncerne i resultatopgørelsen.",
  },
  {
    term: "ROAS",
    meaning: "Omsætning divideret med Meta-budget. 8,125× betyder, at du får budgettet 8,125 gange igen.",
  },
  {
    term: "CAC",
    meaning:
      "Alle omkostninger (Meta + All-in-Web + kundeomkostning) per lukket kunde.",
  },
  {
    term: "Fortjeneste per kunde",
    meaning:
      "Omsætning per kunde minus Meta per kunde, All-in-Web per kunde og omkostning per kunde. Meta og All-in-Web divideres med lukkeraten.",
  },
  {
    term: "DB per kunde",
    meaning:
      "Omsætning per kunde minus All-in-Web per kunde og omkostning per kunde. Meta holdes ude. I procent er det samme tal som DB-graden: dækningsbidrag divideret med omsætning per kunde.",
  },
  {
    term: "Overskud",
    meaning: "Omsætning minus Meta-budget, leadpris til All-in-Web og omkostninger per kunde.",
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
