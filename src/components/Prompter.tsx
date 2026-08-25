import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FASES } from "../data/guion";
import { fmtTime } from "./Header";
import { IconArrowL, IconArrowR, IconX } from "./ui";

export default function Prompter({
  open,
  onClose,
  faseIdx,
  onFase,
  sec,
  running,
}: {
  open: boolean;
  onClose: () => void;
  faseIdx: number;
  onFase: (i: number) => void;
  sec: number;
  running: boolean;
}) {
  const [line, setLine] = useState(0);
  const fase = FASES[faseIdx];

  useEffect(() => {
    if (open) setLine(0);
  }, [open, faseIdx]);

  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") setLine((l) => Math.min(l + 1, fase.prompter.length - 1));
      else if (e.key === "ArrowLeft") setLine((l) => Math.max(l - 1, 0));
      else if (e.key === "ArrowDown") onFase(Math.min(faseIdx + 1, FASES.length - 1));
      else if (e.key === "ArrowUp") onFase(Math.max(faseIdx - 1, 0));
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, faseIdx, fase.prompter.length, onClose, onFase]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#07130e]">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.05]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px 400px at 20% 10%, rgba(242,179,61,0.07), transparent 70%), radial-gradient(600px 400px at 85% 90%, rgba(79,213,152,0.06), transparent 70%)",
        }}
      />

      {/* Barra superior */}
      <div className="relative flex items-center gap-3 border-b border-ridge/60 px-5 py-4 sm:px-8">
        <span className={`h-2.5 w-2.5 rounded-full ${running ? "bg-coral animate-blink" : "bg-dim"}`} />
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber">
            Fase {fase.num} / 06 · {fase.corto}
          </p>
          <p className="truncate text-xs text-fog">{fase.objetivo}</p>
        </div>
        <span className="ml-auto rounded-lg border border-ridge bg-surface px-3 py-1.5 font-display text-sm font-bold tabular-nums text-ink">
          {fmtTime(sec)}
        </span>
        <button
          onClick={onClose}
          aria-label="Salir del modo llamada"
          className="grid h-9 w-9 place-items-center rounded-lg border border-ridge bg-surface text-fog transition-all hover:border-coral/60 hover:text-coral active:scale-90 cursor-pointer"
        >
          <IconX />
        </button>
      </div>

      {/* Frase activa */}
      <div className="relative flex flex-1 flex-col justify-center px-6 sm:px-16 lg:px-28">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-dim">
          Frase {line + 1} de {fase.prompter.length}
        </p>
        <div className="mt-4 min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${faseIdx}-${line}`}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl font-bold leading-snug text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.2]"
            >
              <span className="mr-3 inline-block h-[0.9em] w-1.5 translate-y-[0.12em] rounded-full bg-amber align-baseline" />
              {fase.prompter[line]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Puntos de frases */}
        <div className="mt-8 flex items-center gap-2">
          {fase.prompter.map((_, i) => (
            <button
              key={i}
              onClick={() => setLine(i)}
              aria-label={`Frase ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === line ? "w-8 bg-amber" : "w-2 bg-ridge hover:bg-fog/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Controles inferiores */}
      <div className="relative flex items-center justify-between gap-3 border-t border-ridge/60 px-5 py-4 sm:px-8">
        <button
          onClick={() => onFase(Math.max(faseIdx - 1, 0))}
          disabled={faseIdx === 0}
          className="flex items-center gap-2 rounded-lg border border-ridge bg-surface px-4 py-2.5 text-sm font-semibold text-fog transition-all hover:text-ink hover:border-fog/50 disabled:opacity-30 disabled:pointer-events-none active:scale-95 cursor-pointer"
        >
          <IconArrowL className="h-4 w-4" /> Fase
        </button>
        <div className="hidden items-center gap-4 text-[11px] text-dim sm:flex">
          <span><kbd className="rounded border border-ridge bg-surface px-1.5 py-0.5 font-semibold text-fog">←</kbd> <kbd className="rounded border border-ridge bg-surface px-1.5 py-0.5 font-semibold text-fog">→</kbd> frase</span>
          <span><kbd className="rounded border border-ridge bg-surface px-1.5 py-0.5 font-semibold text-fog">↑</kbd> <kbd className="rounded border border-ridge bg-surface px-1.5 py-0.5 font-semibold text-fog">↓</kbd> fase</span>
          <span><kbd className="rounded border border-ridge bg-surface px-1.5 py-0.5 font-semibold text-fog">Esc</kbd> salir</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLine((l) => Math.max(l - 1, 0))}
            disabled={line === 0}
            aria-label="Frase anterior"
            className="grid h-11 w-11 place-items-center rounded-lg border border-ridge bg-surface text-ink transition-all hover:border-amber/50 hover:text-amber disabled:opacity-30 disabled:pointer-events-none active:scale-90 cursor-pointer"
          >
            <IconArrowL />
          </button>
          <button
            onClick={() => setLine((l) => Math.min(l + 1, fase.prompter.length - 1))}
            disabled={line === fase.prompter.length - 1}
            aria-label="Frase siguiente"
            className="grid h-11 w-11 place-items-center rounded-lg bg-amber text-night transition-all hover:bg-ambersoft disabled:opacity-30 disabled:pointer-events-none active:scale-90 cursor-pointer"
          >
            <IconArrowR />
          </button>
          <button
            onClick={() => onFase(Math.min(faseIdx + 1, FASES.length - 1))}
            disabled={faseIdx === FASES.length - 1}
            className="flex items-center gap-2 rounded-lg border border-ridge bg-surface px-4 py-2.5 text-sm font-semibold text-fog transition-all hover:text-ink hover:border-fog/50 disabled:opacity-30 disabled:pointer-events-none active:scale-95 cursor-pointer"
          >
            Fase <IconArrowR className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
