import { FASES, type FaseId } from "../data/guion";
import { IconPause, IconPhone, IconPlay, IconPrompter, IconReset } from "./ui";

export const fmtTime = (s: number) => {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

export default function Header({
  sec,
  running,
  onToggleRun,
  onReset,
  fase,
  completadas,
  onOpenPrompter,
  onGoFase,
}: {
  sec: number;
  running: boolean;
  onToggleRun: () => void;
  onReset: () => void;
  fase: FaseId;
  completadas: boolean[];
  onOpenPrompter: () => void;
  onGoFase: (id: FaseId) => void;
}) {
  const idx = FASES.findIndex((f) => f.id === fase);

  return (
    <header className="sticky top-0 z-40 border-b border-ridge/70 bg-night/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 py-3 sm:px-6">
        {/* Marca */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber/40 bg-amber/10 text-amber">
            <IconPhone className="h-5 w-5" />
            {running && (
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-night bg-coral animate-blink" />
            )}
          </div>
          <div className="min-w-0 leading-tight">
            <p className="font-display text-sm font-bold tracking-tight text-ink sm:text-base">
              Cierre Consultivo
            </p>
            <p className="flex items-center gap-2 text-[11px] text-fog">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${running ? "bg-coral animate-blink" : "bg-dim"}`}
              />
              Guion de llamada · Coaching ejecutivo
            </p>
          </div>
        </div>

        {/* Ecualizador vivo */}
        <div className="ml-1 hidden items-end gap-[3px] sm:flex" aria-hidden="true">
          {[14, 22, 30, 20, 12].map((h, i) => (
            <span
              key={i}
              className={`eq-bar w-[3px] rounded-full bg-amber ${running ? "" : "eq-idle"}`}
              style={{ height: h, animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>

        {/* Pipeline de fases */}
        <nav className="ml-auto hidden items-center gap-1.5 lg:flex" aria-label="Fases de la llamada">
          {FASES.map((f, i) => {
            const active = i === idx;
            const done = completadas[i];
            return (
              <button
                key={f.id}
                onClick={() => onGoFase(f.id)}
                title={`${f.num} · ${f.corto}`}
                className="group flex flex-col items-center gap-1 cursor-pointer"
              >
                <span
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    active
                      ? "w-9 bg-amber tick-pulse"
                      : done
                        ? "w-6 bg-mint group-hover:bg-mint/80"
                        : "w-6 bg-ridge group-hover:bg-fog/50"
                  }`}
                />
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wide transition-colors ${
                    active ? "text-amber" : done ? "text-mint" : "text-dim group-hover:text-fog"
                  }`}
                >
                  {f.corto}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Timer */}
        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <div
            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 tabular-nums transition-colors duration-300 ${
              running ? "border-amber/50 bg-amber/10 text-amber" : "border-ridge bg-surface text-ink"
            }`}
          >
            <IconClockMini />
            <span className="font-display text-base font-bold tracking-wide">{fmtTime(sec)}</span>
          </div>
          <button
            onClick={onToggleRun}
            aria-label={running ? "Pausar cronómetro" : "Iniciar cronómetro"}
            className="grid h-9 w-9 place-items-center rounded-lg border border-ridge bg-surface text-ink transition-all duration-200 hover:border-amber/60 hover:text-amber active:scale-90 cursor-pointer"
          >
            {running ? <IconPause /> : <IconPlay />}
          </button>
          <button
            onClick={onReset}
            aria-label="Reiniciar cronómetro"
            className="grid h-9 w-9 place-items-center rounded-lg border border-ridge bg-surface text-fog transition-all duration-200 hover:border-coral/60 hover:text-coral active:scale-90 cursor-pointer"
          >
            <IconReset />
          </button>
          <button
            onClick={onOpenPrompter}
            className="hidden items-center gap-2 rounded-lg bg-amber px-4 py-2 font-display text-sm font-bold text-night shadow-[0_8px_24px_-8px_rgba(242,179,61,0.6)] transition-all duration-200 hover:bg-ambersoft active:scale-95 md:flex cursor-pointer"
          >
            <IconPrompter className="h-4 w-4" />
            Modo llamada
          </button>
        </div>
      </div>
    </header>
  );
}

function IconClockMini() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
