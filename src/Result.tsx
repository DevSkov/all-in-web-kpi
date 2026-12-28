import { Icon } from "./Controls";
import { scalingRows, type Inputs, type Economics } from "./lib/economics";
import { formatDkk, formatPct, formatRoas } from "./lib/format";

type Props = { inputs: Inputs; result: Economics; invalid: boolean };

const count = (n: number | null) => n == null ? "—" : n.toLocaleString("da-DK", { maximumFractionDigits: 2 });
export const money = (n: number | null) => formatDkk(n, n !== null && Math.abs(n) < 1 && n !== 0 ? 2 : 0);

function threshold(inputs: Inputs, result: Economics) {
  const { breakEvenCloseRate, leads, fee } = result;
  if (breakEvenCloseRate == null || breakEvenCloseRate > 1 || !leads || fee == null)
    return "Selv hvis alle leads bliver kunder, dækker salget ikke udgifterne.";
  const needed = Math.ceil((inputs.metaBudget + fee) / (inputs.aov - inputs.costPerCustomer) - 1e-10);
  return <>Du skal bruge mindst <strong>{count(needed)} {needed === 1 ? "kunde" : "kunder"}</strong> for at dække dine udgifter.</>;
}

function Breakdown({ inputs, result }: Omit<Props, "invalid">) {
  const profit = result.profit ?? 0;
  const costs = result.totalCosts ?? 0;
  const total = Math.max(result.revenue ?? 0, costs);
  const parts: [string, number, string][] = [
    ...(profit > 0 ? [["Overskud", profit, "#7ccfcb"] as [string, number, string]] : []),
    ["Meta-annoncer", inputs.metaBudget, "#faf8f4"],
    ["All-in-Web", result.fee ?? 0, "#f7c591"],
    ["Levering til kunder", result.variable ?? 0, "#85b8ef"],
  ];
  const segments = parts.map(([, amount], i) => {
    const start = parts.slice(0, i).reduce((s, part) => s + part[1], 0);
    const length = amount / total * 100;
    const gap = Math.min(0.7, length * 0.18);
    return { start: start / total * 100 + gap / 2, length: length - gap };
  });
  const loss = profit <= -0.005;
  return <div className="distribution">
    <div className="ring" data-digits={money(total).length > 12 ? "long" : "short"}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        {segments.map(({ start, length }, i) => length > 0 &&
          <circle key={parts[i][0]} r="52" cx="60" cy="60" fill="none" strokeWidth="13" stroke={parts[i][2]}
            transform="rotate(-90 60 60)" pathLength="100" strokeDasharray={length + " 100"} strokeDashoffset={-start} />)}
      </svg>
      <div><span>{loss ? "Udgifter" : "Omsætning"}</span><b>{money(total)}</b></div>
    </div>
    <dl className="legend">
      {loss && <div><dt>Omsætning</dt><dd>{money(result.revenue)}</dd></div>}
      {parts.map(([name, amount, color]) => <div key={name}>
        <dt><i style={{ backgroundColor: color }} />{name}</dt><dd>{money(amount)}</dd>
      </div>)}
    </dl>
  </div>;
}

export function Result({ inputs, result, invalid }: Props) {
  const { leads, customers, profit, profitPerCustomer } = result;
  const loss = profit !== null && profit <= -0.005;
  const ready = !invalid && profit !== null && inputs.metaBudget > 0;
  const outcome = loss ? "underskud" : profit !== null && Math.abs(profit) < 0.005 ? "resultat" : "overskud";
  const hint = invalid ? "Ret de markerede felter for at se resultatet." :
    !inputs.metaBudget ? "Angiv dit månedlige annoncebudget for at komme i gang." :
    "Angiv en pris pr. lead hos Meta, der er større end 0 kr.";
  const sum = ready ? money(Math.abs(profit)) : "—";

  return <section className="result" id="resultat" tabIndex={-1} aria-label="Dit forventede resultat" data-loss={ready && loss}>
    <svg className="waves" viewBox="0 0 260 155" fill="none" aria-hidden="true">
      {Array.from({ length: 19 }, (_, i) =>
        <path key={i} d={`M${8+i*5} -15 C${40+i*6} ${115-i*5} ${136+i*2} ${-35+i*6} 276 ${158-i*4}`} />)}
    </svg>
    <div className="headline" aria-live="polite" aria-atomic="true">
      <h2>Forventet {ready ? outcome : "resultat"} pr. måned</h2>
      <div className="sum" style={{ fontSize: Math.min(15, 161 / sum.length) + "cqw" }}>
        {sum.replace(/\s*kr\.$/, "")}{ready && <span> kr.</span>}
      </div>
    </div>
    {ready ? <>
      <dl className="metrics" data-wide={Math.max(count(leads).length, count(customers).length, money(profitPerCustomer).length - 4) > 7}>
        <div><dt>Leads</dt><dd>{count(leads)}</dd></div>
        <div><dt>Nye kunder</dt><dd>{count(customers)}</dd></div>
        <div><dt>Pr. kunde</dt><dd>{money(profitPerCustomer)}</dd></div>
      </dl>
      <Breakdown result={result} inputs={inputs} />
      <div className="takeaway">
        <Icon name="target" size={27} />
        <p>{threshold(inputs, result)}</p>
      </div>
    </> : <p className="empty">{hint}</p>}
  </section>;
}

type Line = [string, string];

function Lines({ rows }: { rows: Line[] }) {
  return <dl className="line-items">{rows.map(([key, val]) =>
    <div key={key}><dt>{key}</dt><dd>{val}</dd></div>)}</dl>;
}

export function Details({ inputs: a, result: r, invalid }: Props) {
  if (invalid || r.profit === null || !a.metaBudget) return null;
  const costs = a.metaBudget + (r.fee ?? 0);
  const acquisition = r.customers ? costs / r.customers : null;
  return <section className="more" aria-label="Detaljer">
    <details>
      <summary><Icon name="list" />Sådan er resultatet beregnet<Icon name="plus" /></summary>
      <div className="details-grid">
        <div>
          <h3>Pr. måned</h3>
          <Lines rows={[
            ["Omsætning", money(r.revenue)], ["Meta-annoncer", money(a.metaBudget)],
            ["Honorar til All-in-Web", money(r.fee)], ["Levering til kunder", money(r.variable)],
            ["Udgifter i alt", money(r.totalCosts)], ["Resultat før faste udgifter", money(r.profit)],
          ]} />
          <p>Vi regner med {count(r.leads)} leads og en lukkerate på {formatPct(a.closeRate, 2)}. Antallet af kunder er et gennemsnit, så det kan være et decimaltal.</p>
        </div>
        <div>
          <h3>Pr. kunde</h3>
          <Lines rows={[
            ["Omsætning", money(a.aov)], ["Levering", money(a.costPerCustomer)],
            ["Honorar til All-in-Web", money(r.feePerCustomer)], ["Dækningsbidrag før Meta", money(r.dbPerCustomer)],
            ["Meta-annoncer", money(r.metaPerCustomer)], ["Resultat", money(r.profitPerCustomer)],
          ]} />
          <p>{acquisition === null ? "Der er ingen salg at fordele udgifterne på." : <>En ny kunde koster {money(acquisition)} i annoncer og honorar (CAC). Med levering er de samlede omkostninger pr. kunde {money(r.cac)}.</>}</p>
        </div>
        <div>
          <h3>Hvornår går det i nul?</h3>
          <Lines rows={[
            ["Maks. pris pr. lead hos Meta", formatDkk(r.maxLeadPrice, 2)],
            ["Mindste lukkerate", formatPct(r.breakEvenCloseRate, 2)],
            ["Antal leads ved nulpunktet", count(r.breakEvenLeads)],
            ["Omsætning ved nulpunktet", money(r.breakEvenKroner)],
            ["Sikkerhedsmargin", formatPct(r.safetyMargin)],
          ]} />
          <p>Mindste lukkerate gælder ved din nuværende leadpris. Antallet af leads ved nulpunktet forudsætter et fast annoncebudget og din valgte lukkerate.</p>
        </div>
        <div>
          <h3>Afkast og værdi pr. lead</h3>
          <Lines rows={[
            ["Afkast pr. annoncekrone (ROAS)", formatRoas(r.roas)],
            ["Omsætning pr. lead", formatDkk(r.revenuePerLead, 2)],
            ["Honorar og levering pr. lead", formatDkk(r.variablePerLead, 2)],
            ["Dækningsbidrag pr. lead", formatDkk(r.dbPerLead, 2)],
            ["Dækningsgrad før Meta", formatPct(r.dbGrad)],
          ]} />
          <p>ROAS viser omsætningen pr. krone brugt hos Meta. I dækningsbidraget trækker vi honorar og levering fra omsætningen. En streg betyder, at tallet ikke kan beregnes.</p>
        </div>
      </div>
    </details>
    <details>
      <summary><Icon name="chart" />Hvad hvis du ændrer budgettet?<Icon name="plus" /></summary>
      <p>Her ændrer vi kun dit annoncebudget. Prisen pr. lead, lukkeraten og beløbene pr. kunde er de samme i alle syv eksempler.</p>
      <div className="scaling">
        <div><strong>Budget</strong><strong>Kunder</strong><strong>Resultat</strong></div>
        {scalingRows(a).map((row, i) => <div key={i} className={row.isCurrent ? "selected" : ""}>
          <span>{money(row.budget)}{row.isCurrent && <small>Dit budget</small>}</span>
          <span>{count(row.customers)}</span>
          <span><i style={{ width: ((i+4)*10) + "%" }} />{money(row.profit)}</span>
        </div>)}
      </div>
    </details>
  </section>;
}
