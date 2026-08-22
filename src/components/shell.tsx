import type { ReactNode } from "react";
import { Calculator, RotateCcw } from "lucide-react";

export function Shell({
  children,
  onReset,
}: {
  children: ReactNode;
  onReset: () => void;
}) {
  return (
    <main className="min-h-screen bg-paper-soft text-ink">
      <div className="grid min-h-screen lg:grid-cols-[270px_1fr]">
        <aside className="hidden border-r border-line bg-white p-5 lg:flex lg:flex-col">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-[var(--radius-card)] bg-ink text-sm font-black text-white">
              AIW
            </div>
            <div>
              <p className="font-black text-ink">All-in-Web</p>
              <p className="text-sm font-semibold text-muted">KPI-simulator</p>
            </div>
          </div>

          <div className="mt-6 rounded-[var(--radius-card)] border border-line bg-paper-soft p-4">
            <p className="text-xs font-black uppercase text-phthalo">Kundeøkonomi</p>
            <p className="mt-2 font-black text-ink">Break-even</p>
            <p className="mt-3 text-xs font-semibold leading-5 text-muted">
              Indtast dine tal og se om annonceringen tjener penge. Ingen live Meta-data — kun
              simulator.
            </p>
          </div>

          <nav className="mt-8 grid gap-2">
            <span className="flex min-h-12 items-center gap-3 rounded-[var(--radius-card)] bg-phthalo px-3 text-sm font-black text-white">
              <Calculator className="size-4" />
              Break-even
            </span>
            <button
              className="flex min-h-12 items-center gap-3 rounded-[var(--radius-card)] px-3 text-left text-sm font-black text-muted-strong transition hover:bg-paper-soft"
              onClick={onReset}
              type="button"
            >
              <RotateCcw className="size-4" />
              Nulstil
            </button>
          </nav>

          <p className="mt-auto border-t border-line pt-5 text-xs font-semibold leading-5 text-muted">
            Prototype uden for CRM. Senere kan siden kopieres ind som en dashboard-feature.
          </p>
        </aside>

        <section className="min-w-0">
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden">
            <div>
              <p className="text-xs font-black uppercase text-phthalo">All-in-Web</p>
              <p className="font-black text-ink">Break-even</p>
            </div>
            <div className="rounded-full bg-ink px-3 py-1 text-xs font-black uppercase text-white">
              Simulator
            </div>
          </div>
          <div className="p-4 md:p-7">{children}</div>
        </section>
      </div>
    </main>
  );
}
