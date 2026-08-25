import { useState } from "react";
import { FASES, POSICION, fmtUS } from "../data/guion";
import { Bar, IconFlame, IconNote, IconShield, IconTarget } from "./ui";

export default function SidePanel({
  checks,
  notas,
  setNotas,
  onResetAll,
}: {
  checks: Record<string, boolean>;
  notas: string;
  setNotas: (v: string) => void;
  onResetAll: () => void;
}) {
  const [confirm, setConfirm] = useState(false);

  const apIds = FASES[0].checks.map((c) => c.id);
  const preguntas = apIds.filter((id) => checks[id]).length;
  const objIds = ["obj-cara", "obj-pensar", "obj-barata"];
  const objs = objIds.filter((id) => checks[id]).length;
  const fasesDone = FASES.filter((f) => f.checks.every((c) => checks[c.id])).length;

  return (
    <aside className="space-y-4">
      {/* Objetivo */}
      <div className="rounded-2xl border border-amber/35 bg-gradient-to-br from-amber/[0.1] to-surface p-5">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-amber">
          <IconTarget className="h-4 w-4" /> Objetivo de la llamada
        </p>
        <p className="mt-2 font-display text-lg font-bold leading-snug text-ink">
          Agendar el diagnóstico de 30 min — gratis y sin compromiso.
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-fog">
          Esta llamada no vende el programa: vende la siguiente llamada.
        </p>
      </div>

      {/* Progreso */}
      <div className="rounded-2xl border border-ridge bg-pine/70 p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-dim">
          Progreso en vivo
        </p>
        <div className="mt-4 space-y-4">
          <StatRow label="Preguntas de diagnóstico" value={`${preguntas}/${apIds.length}`} v={preguntas / apIds.length} />
          <StatRow label="Objeciones manejadas" value={`${objs}/3`} v={objs / 3} />
          <StatRow label="Fases completas" value={`${fasesDone}/6`} v={fasesDone / 6} tone={fasesDone === 6 ? "mint" : "amber"} />
        </div>
      </div>

      {/* Líneas rojas */}
      <div className="rounded-2xl border border-coral/35 bg-coral/[0.05] p-5">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-coral">
          <IconShield className="h-4 w-4" /> Líneas rojas
        </p>
        <ul className="mt-3 space-y-2.5 text-sm leading-snug text-ink/90">
          <li className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
            Mínimo innegociable: <strong className="text-ink">{fmtUS(POSICION.minimo)}</strong> / 3 meses
          </li>
          <li className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
            Sin sesiones ilimitadas
          </li>
          <li className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
            Sin precio antes del diagnóstico
          </li>
        </ul>
      </div>

      {/* BATNA */}
      <div className="rounded-2xl border border-mint/30 bg-mint/[0.05] p-5">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-mint">
          <IconFlame className="h-4 w-4" /> Si no hay acuerdo
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink/90">{POSICION.planB}</p>
      </div>

      {/* Notas */}
      <div className="rounded-2xl border border-ridge bg-pine/70 p-5">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-dim">
          <IconNote className="h-4 w-4" /> Notas de la llamada
        </p>
        <textarea
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          placeholder="Dolor principal del prospecto, cifras que mencionó, día del diagnóstico…"
          className="mt-3 h-32 w-full resize-none rounded-lg border border-ridge bg-surface p-3 text-sm leading-relaxed text-ink placeholder:text-dim focus:border-amber/60 focus:outline-none transition-colors duration-300"
        />
        <p className="mt-1.5 text-[11px] text-dim">Se guardan solas en este navegador.</p>
      </div>

      {/* Reinicio */}
      <div className="flex justify-end">
        {confirm ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-fog">¿Borrar progreso y notas?</span>
            <button
              onClick={() => {
                onResetAll();
                setConfirm(false);
              }}
              className="rounded-lg border border-coral/60 bg-coral/15 px-3 py-1.5 text-xs font-bold text-coral transition-all hover:bg-coral/25 active:scale-95 cursor-pointer"
            >
              Sí, borrar
            </button>
            <button
              onClick={() => setConfirm(false)}
              className="rounded-lg border border-ridge bg-surface px-3 py-1.5 text-xs font-semibold text-fog hover:text-ink transition-colors cursor-pointer"
            >
              No
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirm(true)}
            className="text-xs font-semibold text-dim underline decoration-dotted underline-offset-4 transition-colors hover:text-coral cursor-pointer"
          >
            Reiniciar para la próxima llamada
          </button>
        )}
      </div>
    </aside>
  );
}

function StatRow({
  label,
  value,
  v,
  tone = "amber",
}: {
  label: string;
  value: string;
  v: number;
  tone?: "amber" | "mint";
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-xs font-medium text-fog">{label}</span>
        <span className={`font-display text-sm font-bold tabular-nums ${v >= 1 ? "text-mint" : "text-ink"}`}>
          {value}
        </span>
      </div>
      <Bar value={v} tone={v >= 1 ? "mint" : tone} />
    </div>
  );
}
