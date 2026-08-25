import { FASES, type FaseId } from "../data/guion";
import { Bar, IconCheck } from "./ui";

export default function Rail({
  fase,
  onGo,
  checks,
}: {
  fase: FaseId;
  onGo: (id: FaseId) => void;
  checks: Record<string, boolean>;
}) {
  return (
    <nav aria-label="Fases del guion" className="space-y-2">
      <p className="px-2 text-[11px] font-bold uppercase tracking-[0.18em] text-dim">
        Flujo de la llamada
      </p>
      {FASES.map((f, i) => {
        const done = f.checks.filter((c) => checks[c.id]).length;
        const total = f.checks.length;
        const complete = done === total;
        const active = f.id === fase;
        return (
          <div key={f.id} className="relative">
            {i < FASES.length - 1 && (
              <span
                className={`absolute left-[27px] top-[54px] h-[calc(100%-38px)] w-px ${
                  complete ? "bg-mint/50" : "bg-ridge/80"
                }`}
                aria-hidden="true"
              />
            )}
            <button
              onClick={() => onGo(f.id)}
              className={`group relative flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-300 cursor-pointer ${
                active
                  ? "border-amber/50 bg-amber/[0.08] shadow-[0_10px_30px_-14px_rgba(242,179,61,0.4)]"
                  : "border-transparent hover:border-ridge hover:bg-surface/70"
              }`}
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border font-display text-sm font-extrabold transition-all duration-300 ${
                  complete
                    ? "border-mint/60 bg-mint/15 text-mint"
                    : active
                      ? "border-amber/60 bg-amber/15 text-amber"
                      : "border-ridge bg-surface text-dim group-hover:text-fog"
                }`}
              >
                {complete ? <IconCheck className="h-4 w-4" /> : f.num}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block truncate text-sm font-semibold transition-colors ${
                    active ? "text-ink" : "text-fog group-hover:text-ink"
                  }`}
                >
                  {f.corto}
                </span>
                <span className="mt-1.5 block">
                  <Bar value={total ? done / total : 0} tone={complete ? "mint" : "amber"} />
                </span>
              </span>
              <span
                className={`shrink-0 text-[10px] font-bold tabular-nums ${
                  complete ? "text-mint" : active ? "text-amber" : "text-dim"
                }`}
              >
                {done}/{total}
              </span>
            </button>
          </div>
        );
      })}
      <div className="mt-4 rounded-xl border border-dashed border-ridge px-3 py-3 text-xs leading-relaxed text-fog">
        El orden importa: cada fase alimenta la siguiente. No saltes al precio sin diagnóstico.
      </div>
    </nav>
  );
}
