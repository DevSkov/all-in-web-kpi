import { useEffect, useRef, useState } from "react";
import { Control, fields, Icon } from "./Controls";
import { Details, Result, money } from "./Result";
import { calculate, DEMO_INPUTS, type Inputs } from "./lib/economics";
import { emptyInputs, loadInputs, saveInputs } from "./lib/storage";
import dayLogo from "./logo.svg";
import nightLogo from "./logo-night.svg";

function getTheme() {
  try { return localStorage.getItem("aiw-theme") === "dark"; }
  catch { return false; }
}

export default function App() {
  const [inputs, setInputs] = useState(loadInputs);
  const [issues, setIssues] = useState<Partial<Record<keyof Inputs, boolean>>>({});
  const [night, setNight] = useState(getTheme);
  const [local, setLocal] = useState(true);
  const [revision, setRevision] = useState(0);
  const [previous, setPrevious] = useState<Inputs | null>(null);
  const [showJump, setShowJump] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const invalid = Object.values(issues).some(Boolean);
  const demo = !invalid && fields.every(({ key }) => inputs[key] === DEMO_INPUTS[key]);
  const result = calculate(inputs);

  useEffect(() => {
    if (invalid) return;
    try { saveInputs(inputs); setLocal(true); }
    catch { setLocal(false); }
  }, [inputs, invalid]);

  useEffect(() => {
    const panel = document.getElementById("resultat");
    if (!panel || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowJump(!entry.isIntersecting && entry.boundingClientRect.top > 0);
    }, { rootMargin: "0px 0px -86px 0px" });
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  function useValues(next: Inputs, undo = false) {
    setPrevious(undo ? null : inputs);
    setIssues({});
    setInputs(next);
    setRevision(n => n + 1);
  }

  return <div className="app" data-theme={night ? "dark" : "light"}>
    <header>
      <div className="wrap nav">
        <a href="https://all-in-web.dk/" aria-label="All-in-Webs hjemmeside" className="brand">
          <img src={dayLogo} width="243" height="108" alt="All-in-Web" className="day" />
          <img src={nightLogo} width="243" height="108" alt="All-in-Web" className="night" />
        </a>
        <button className="help" type="button" aria-label="Sådan virker det" onClick={() => dialog.current?.showModal()}>
          <Icon name="help" size={19} /><span>Sådan virker det</span>
        </button>
        <button className="save" type="button" onClick={() => window.print()} disabled={invalid || !inputs.metaBudget || !inputs.leadPrice}>
          Gem som PDF <span><Icon name="download" size={17} /></span>
        </button>
        <button className="theme" type="button" aria-label={night ? "Skift til lyst tema" : "Skift til mørkt tema"}
          onClick={() => {
            setNight(!night);
            try { localStorage.setItem("aiw-theme", night ? "light" : "dark"); } catch { /* Optional preference */ }
          }}><Icon name={night ? "moon" : "sun"} size={21}/></button>
      </div>
    </header>
    <main className="wrap">
      <div className="intro">
        <h1>Hvad tjener du på <span>dine annoncer?</span></h1>
        <p>Justér tallene, og se med det samme, om din annoncering betaler sig.</p>
      </div>
      <div className="calculator">
        <section className="inputs" aria-labelledby="input-title">
          <div className="input-head">
            <h2 id="input-title">Dine tal</h2>
            {demo ? <span className="example">Eksempeltal</span> :
              <button type="button" className="load" onClick={() => useValues(DEMO_INPUTS)}>Vis eksempel</button>}
            <button type="button" className="reset" onClick={() => previous ? useValues(previous, true) : useValues(emptyInputs())}>
              <Icon name="reset" size={16} />{previous ? "Fortryd" : "Nulstil"}
            </button>
          </div>
          <div key={revision} className="fields">
            {fields.map(field => <Control key={field.key} field={field} value={inputs[field.key]}
              invalid={bad => setIssues(old => ({ ...old, [field.key]: bad }))}
              change={n => { setPrevious(null); setInputs(old => ({ ...old, [field.key]: n })); }}
            />)}
          </div>
        </section>
        {showJump && !invalid && inputs.metaBudget > 0 && result.profit !== null &&
          <a className="jump" href="#resultat">
            <span>Se resultat <Icon name="down" size={16} /></span>
            <b>{money(result.profit)}</b>
          </a>}
        <Result inputs={inputs} result={result} invalid={invalid} />
      </div>
      <Details inputs={inputs} result={result} invalid={invalid} />
      <p className="privacy"><Icon name="lock" size={15} />{local ? "Dine tal gemmes kun i denne browser." : "Browseren tillader ikke at gemme dine tal."}</p>
    </main>
    <dialog ref={dialog} aria-labelledby="help-title" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <article>
        <button type="button" className="theme" aria-label="Luk" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
        <h2 id="help-title">Sådan virker det</h2>
        <p>Skriv dine egne tal i felterne, eller træk i skyderne. Brug samme måned og samme momsgrundlag for alle beløb.</p>
        <h3>Fra henvendelse til salg</h3>
        <p>Vi deler annoncebudgettet med prisen pr. lead hos Meta. Din lukkerate afgør derefter, hvor mange af de henvendelser der bliver til kunder.</p>
        <h3>Hvad er der tilbage?</h3>
        <p>Fra omsætningen trækker vi annoncebudget, honorar til All-in-Web og udgifter til levering. Faste udgifter og skat indgår ikke.</p>
        <h3>Hvad skal der til for at gå i nul?</h3>
        <p>Vi deler udgifterne til annoncer og honorar med det beløb, du har tilbage pr. kunde efter levering. Vi runder op til nærmeste hele kunde.</p>
        <p>Alle beløb er estimater. Vi henter ingen tal fra Meta. Vælg “Gem som PDF” og derefter PDF i printvinduet for at gemme en kopi.</p>
      </article>
    </dialog>
  </div>;
}
