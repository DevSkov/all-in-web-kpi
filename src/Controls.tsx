import { useState } from "react";
import type { Inputs } from "./lib/economics";

const paths = {
  down: "M12 3v18m-7-7 7 7 7-7",
  help: "M9 9a3 3 0 1 1 4.5 2.6C12.5 12.2 12 12.6 12 14m0 3h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
  info: "M12 11v5m0-9h.01 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
  reset: "M3 11a9 9 0 1 1 2.3 7M3 4v7h7",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon: "M21.3 13A9.5 9.5 0 0 1 11 2.7 9.5 9.5 0 1 0 21.3 13Z",
  target: "M21.8 10A10 10 0 1 1 14 2.2 M17.9 11A6 6 0 1 1 13 6.1 M12 12l6-6m0 0V3l3-2v3h3l-3 2Z",
  close: "M6 6l12 12M6 18 18 6",
  plus: "M4 12h16M12 4v16",
  chart: "M3 3v18h18M7 15l4-5 4 3 6-8",
  list: "M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

type Field = {
  key: keyof Inputs;
  label: string;
  hint: string;
  max: number;
  step: number;
};

export const fields: Field[] = [
  { key: "metaBudget", label: "Annoncebudget pr. måned", max: 20000, step: 100,
    hint: "Det beløb du bruger på annoncer hos Meta, uden honorar til All-in-Web." },
  { key: "leadPrice", label: "Pris pr. lead hos Meta", max: 500, step: 5,
    hint: "En henvendelse kaldes et lead. Del dit annonceforbrug med antallet af henvendelser for at finde prisen." },
  { key: "feePerLead", label: "Honorar til All-in-Web pr. lead", max: 500, step: 5,
    hint: "Det du betaler All-in-Web for hver henvendelse, uanset om den fører til et salg. Skriv 0, hvis der ikke er et honorar." },
  { key: "closeRate", label: "Lukkerate", max: 100, step: 1,
    hint: "Hvor mange af dine leads bliver til betalende kunder? Hvis du får 3 kunder ud af 10 leads, er din lukkerate 30 %." },
  { key: "aov", label: "Omsætning pr. kunde", max: 5000, step: 50,
    hint: "Det beløb du i gennemsnit sælger for til en ny kunde, før dine udgifter er trukket fra." },
  { key: "costPerCustomer", label: "Omkostninger pr. kunde", max: 1500, step: 10,
    hint: "Dine direkte udgifter til fx materialer og arbejdstid for én kunde. Annoncer og honorar regnes med separat." },
];

const formatter = new Intl.NumberFormat("da-DK", { maximumFractionDigits: 2, useGrouping: true });

function parseAmount(text: string) {
  const clean = text.trim().replace(/\s*(kr\.?|%)$/i, "").replace(/\s/g,"");
  if (clean === "") return 0;
  const normalized = /^\d{1,3}(\.\d{3})+(,\d{0,2})?$/.test(clean) ? clean.replaceAll(".", "") : clean;
  return /^(\d+([.,]\d{0,2})?|[.,]\d{1,2})$/.test(normalized)
    ? Number(normalized.replace(",", ".")) : NaN;
}

type Props = {
  field: Field;
  value: number;
  change: (amount: number) => void;
  invalid: (status: boolean) => void;
};

export function Control({ field, value, change, invalid }: Props) {
  const [draft, setDraft] = useState<string | null>(null);
  const [explain, setExplain] = useState(false);
  const isRate = field.key === "closeRate";
  const amount = isRate ? Number((value * 100).toFixed(2)) : value;
  const cap = isRate ? 100 : 999999999.99;
  const [dragMax, setDragMax] = useState<number | null>(null);
  const range = dragMax ?? Math.max(field.max, Math.ceil(amount / field.max) * field.max);
  const suffix = isRate ? "%" : "kr.";
  const id = field.key;
  const raw = draft === null ? amount : parseAmount(draft);
  const error = !Number.isFinite(raw) || raw < 0 || raw > cap;
  const message = isRate ? "Skriv et tal fra 0 til 100." : "Skriv et beløb fra 0 til 999.999.999,99 kr. med højst to decimaler.";

  function update(text: string | null, next: number) {
    setDraft(text);
    const bad = !Number.isFinite(next) || next < 0 || next > cap;
    invalid(bad);
    if (!bad) change(isRate ? next / 100 : next);
  }

  return <div className="control" onKeyDown={e => {
    if (e.key === "Escape") {
      setExplain(false);
      if (error) update(null, amount);
    }
  }}>
    <div className="field-text">
      <label htmlFor={id}>{field.label}</label>
      <button className="info" type="button" aria-label={"Om " + field.label.toLowerCase()}
        aria-expanded={explain} aria-controls={id + "-hint"} onClick={() => setExplain(!explain)}>
        <Icon name="info" size={16} />
      </button>
    </div>
    <div className="amount" data-invalid={error} data-wide={amount >= 100000}>
      <input id={id} type="text" inputMode="decimal" autoComplete="off"
        aria-invalid={error} aria-describedby={error ? id + "-error" : id + "-hint"}
        value={draft ?? formatter.format(amount)}
        onFocus={e => { if (!error) setDraft(String(Number(amount.toFixed(2))).replace(".", ",")); e.target.select(); }}
        onBlur={() => { if (!error) setDraft(null); }}
        onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); }}
        onChange={e => update(e.target.value, parseAmount(e.target.value))} />
      <span>{suffix}</span>
    </div>
    <input className="range" type="range" min="0" max={range} step={field.step}
      aria-label={"Juster " + field.label.toLowerCase()} aria-valuetext={formatter.format(amount) + " " + suffix}
      onPointerDown={() => setDragMax(range)} onPointerUp={() => setDragMax(null)}
      onPointerCancel={() => setDragMax(null)} onBlur={() => setDragMax(null)}
      value={amount} onChange={e => update(null, e.target.valueAsNumber)}
      style={{ backgroundSize: (100 * amount / range) + "% 4px, 100% 4px" }} />
    <p id={id + "-hint"} hidden={!explain}>{field.hint}</p>
    {error && <p className="error" id={id + "-error"} role="alert">{message}</p>}
  </div>;
}
