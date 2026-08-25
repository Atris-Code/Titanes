import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FASES, type FaseId } from "./data/guion";
import Header from "./components/Header";
import Rail from "./components/Rail";
import SidePanel from "./components/SidePanel";
import Prompter from "./components/Prompter";
import { renderFase } from "./components/Fases";

const K_CHECKS = "cierre-consultivo-checks-v1";
const K_NOTAS = "cierre-consultivo-notas-v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [fase, setFase] = useState<FaseId>("apertura");
  const [checks, setChecks] = useState<Record<string, boolean>>(() => load(K_CHECKS, {}));
  const [notas, setNotas] = useState<string>(() => load(K_NOTAS, ""));
  const [sec, setSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [prompter, setPrompter] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  /* Cronómetro */
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  /* Persistencia */
  useEffect(() => {
    try {
      localStorage.setItem(K_CHECKS, JSON.stringify(checks));
    } catch {}
  }, [checks]);
  useEffect(() => {
    try {
      localStorage.setItem(K_NOTAS, JSON.stringify(notas));
    } catch {}
  }, [notas]);

  const faseIdx = FASES.findIndex((f) => f.id === fase);
  const faseData = FASES[faseIdx];
  const completadas = FASES.map((f) => f.checks.every((c) => checks[c.id]));

  const goFase = (id: FaseId) => {
    setFase(id);
    contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggle = (id: string) => setChecks((c) => ({ ...c, [id]: !c[id] }));
  const setAll = (ids: string[], v: boolean) =>
    setChecks((c) => {
      const next = { ...c };
      ids.forEach((id) => (next[id] = v));
      return next;
    });

  const resetAll = () => {
    setChecks({});
    setNotas("");
    setSec(0);
    setRunning(false);
    setFase("apertura");
  };

  return (
    <div className="relative min-h-screen font-body text-ink">
      {/* Fondo por capas */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-night" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 520px at 78% -10%, rgba(242,179,61,0.09), transparent 70%), radial-gradient(760px 500px at -8% 32%, rgba(79,213,152,0.07), transparent 70%), radial-gradient(600px 420px at 60% 110%, rgba(124,196,255,0.05), transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -top-32 right-[8%] h-72 w-72 rounded-full bg-amber/[0.05] blur-3xl animate-drift" />
        <div className="absolute bottom-[12%] left-[4%] h-80 w-80 rounded-full bg-mint/[0.05] blur-3xl animate-drift2" />
        <div className="absolute inset-0 bg-noise opacity-[0.045]" />
      </div>

      <Header
        sec={sec}
        running={running}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={() => {
          setSec(0);
          setRunning(false);
        }}
        fase={fase}
        completadas={completadas}
        onOpenPrompter={() => setPrompter(true)}
        onGoFase={goFase}
      />

      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)_318px]">
          {/* Riel izquierdo */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <Rail fase={fase} onGo={goFase} checks={checks} />
            </div>
          </div>

          {/* Chips móviles */}
          <div className="lg:hidden -mx-4 px-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {FASES.map((f, i) => (
                <button
                  key={f.id}
                  onClick={() => goFase(f.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    f.id === fase
                      ? "border-amber/60 bg-amber/15 text-amber"
                      : completadas[i]
                        ? "border-mint/40 bg-mint/10 text-mint"
                        : "border-ridge bg-surface text-fog"
                  }`}
                >
                  <span className="font-display font-extrabold">{f.num}</span>
                  {f.corto}
                </button>
              ))}
            </div>
          </div>

          {/* Contenido de la fase */}
          <div ref={contentRef} className="min-w-0 scroll-mt-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={fase}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderFase(fase, {
                  fase: faseData,
                  checks,
                  toggle,
                  setAll,
                  onPrev: faseIdx > 0 ? () => goFase(FASES[faseIdx - 1].id) : undefined,
                  onNext:
                    faseIdx < FASES.length - 1
                      ? () => goFase(FASES[faseIdx + 1].id)
                      : undefined,
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Panel derecho */}
          <div className="lg:col-span-2 xl:col-span-1">
            <div className="sticky top-24">
              <SidePanel checks={checks} notas={notas} setNotas={setNotas} onResetAll={resetAll} />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-ridge/60">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <span className="font-display font-bold text-fog">Cierre Consultivo</span> — guion de
            llamada v1 · Coaching ejecutivo para dueños de agencias
          </p>
          <p>
            Módulos: Cerrador Consultivo · Arquitecto de Ofertas · Analista de Rentabilidad ·
            Negociador Estratégico
          </p>
        </div>
      </footer>

      <Prompter
        open={prompter}
        onClose={() => setPrompter(false)}
        faseIdx={faseIdx}
        onFase={(i) => setFase(FASES[i].id)}
        sec={sec}
        running={running}
      />
    </div>
  );
}
