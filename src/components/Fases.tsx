import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  COSTOS,
  COSTO_TOTAL,
  FASES,
  OBJECIONES,
  POSICION,
  fmtUS,
  type Fase,
  type FaseId,
} from "../data/guion";
import {
  Bar,
  Callout,
  Check,
  CopyBtn,
  IconArrowL,
  IconArrowR,
  IconCheck,
  IconChevron,
  IconClock,
  IconFlame,
  IconShield,
  IconTarget,
  Reveal,
  ScriptLine,
  Tag,
} from "./ui";

/* ============ Shell común de fase ============ */

function Shell({
  fase,
  checks,
  toggle,
  setAll,
  onPrev,
  onNext,
  children,
}: {
  fase: Fase;
  checks: Record<string, boolean>;
  toggle: (id: string) => void;
  setAll: (ids: string[], v: boolean) => void;
  onPrev?: () => void;
  onNext?: () => void;
  children: ReactNode;
}) {
  const done = fase.checks.filter((c) => checks[c.id]).length;
  const total = fase.checks.length;
  const allDone = done === total;
  const next = FASES[FASES.findIndex((f) => f.id === fase.id) + 1];

  return (
    <div>
      {/* Cabecera de fase */}
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <p className="font-display text-6xl font-extrabold leading-none num-outline sm:text-7xl">
            {fase.num}
          </p>
          <div className="pb-1 text-right">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber">
              Fase {fase.num} / 06 · {fase.fuente}
            </p>
            <p className="mt-1 text-xs text-fog tabular-nums">
              {done}/{total} pasos completados
            </p>
          </div>
        </div>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-[42px] sm:leading-[1.05]">
          {fase.titulo}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-fog">{fase.objetivo}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Tag tone="amber">
            <IconClock className="h-3 w-3" /> {fase.tiempo}
          </Tag>
          {fase.origen.map((o) => (
            <Tag key={o}>{o}</Tag>
          ))}
        </div>
        <div className="mt-5">
          <Bar value={total ? done / total : 0} tone={allDone ? "mint" : "amber"} />
        </div>
      </Reveal>

      {/* Cuerpo */}
      <div className="mt-8 space-y-5">{children}</div>

      {/* Checklist de la fase */}
      <Reveal>
        <section className="rounded-2xl border border-ridge bg-pine/70 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-ink">
              Checklist de la fase
            </h3>
            <button
              onClick={() => setAll(fase.checks.map((c) => c.id), !allDone)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-all duration-200 active:scale-95 cursor-pointer ${
                allDone
                  ? "border-mint/50 bg-mint/15 text-mint hover:bg-mint/25"
                  : "border-ridge bg-surface text-fog hover:border-amber/50 hover:text-amber"
              }`}
            >
              {allDone ? "Desmarcar todo" : "Marcar todo"}
            </button>
          </div>
          <div className="mt-3 grid gap-0.5 sm:grid-cols-2">
            {fase.checks.map((c) => (
              <Check key={c.id} checked={!!checks[c.id]} onToggle={() => toggle(c.id)}>
                {c.texto}
              </Check>
            ))}
          </div>
          <AnimatePresence>
            {allDone && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 flex items-center gap-2 overflow-hidden text-sm font-semibold text-mint"
              >
                <IconCheck className="h-4 w-4" /> Fase completada.
                {next ? ` Sigue: ${next.corto}.` : " Llamada cerrada."}
              </motion.p>
            )}
          </AnimatePresence>
        </section>
      </Reveal>

      {/* Navegación */}
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-ridge/70 pt-6">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="flex items-center gap-2 rounded-lg border border-ridge bg-surface px-4 py-2.5 text-sm font-semibold text-fog transition-all duration-200 hover:border-fog/50 hover:text-ink active:scale-95 cursor-pointer"
          >
            <IconArrowL className="h-4 w-4" /> Anterior
          </button>
        ) : (
          <span />
        )}
        {onNext && next ? (
          <button
            onClick={onNext}
            className="group flex items-center gap-2 rounded-lg bg-amber px-5 py-2.5 font-display text-sm font-bold text-night transition-all duration-200 hover:bg-ambersoft active:scale-95 cursor-pointer"
          >
            Siguiente: {next.corto}
            <IconArrowR className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        ) : (
          <span className="rounded-lg border border-mint/40 bg-mint/10 px-4 py-2.5 text-sm font-semibold text-mint">
            Fin del guion
          </span>
        )}
      </div>
    </div>
  );
}

/* ============ 01 · Apertura ============ */

export function FaseApertura(p: ShellProps) {
  return (
    <Shell {...p}>
      <Reveal>
        <Callout tone="amber" title="Regla de oro del diagnóstico">
          No hables de <strong className="text-ink">precio</strong> ni de{" "}
          <strong className="text-ink">producto</strong> hasta que el prospecto haya articulado su
          problema. Primero diagnóstico, después oferta.
        </Callout>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-dim">
          Preguntas — di esto
        </h2>
        <div className="space-y-3">
          {p.fase.script.map((s, i) => (
            <ScriptLine key={i} texto={s.texto} nota={s.nota} />
          ))}
        </div>
      </Reveal>
    </Shell>
  );
}

/* ============ 02 · Oferta ============ */

export function FaseOferta(p: ShellProps) {
  const partes = [
    { k: "Resultado", v: POSICION.resultado, tone: "text-amber" },
    {
      k: "Mecanismo",
      v: "Proceso propio de 3 fases — diagnóstico, oferta y cierre — validado con 2 clientes.",
      tone: "text-mint",
    },
    { k: "Plazo", v: "90 días: 30 de diagnóstico y rediseño + 60 de implementación.", tone: "text-sky" },
    { k: "Garantía", v: "Cubre invertir dinero y tiempo sin ver resultados.", tone: "text-coral" },
  ];
  return (
    <Shell {...p}>
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-amber/30 bg-gradient-to-br from-amber/[0.12] to-surface p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber">
            Resultado prometido
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
            «Un sistema de ventas propio que opera{" "}
            <span className="text-amber">sin depender del fundador</span>.»
          </p>
          <div className="mt-4 flex justify-end opacity-80">
            <CopyBtn text={`Lograrás: ${POSICION.resultado}`} label="Copiar promesa" />
          </div>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-dim">
          Anatomía de la oferta
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {partes.map((x, i) => (
            <div key={x.k} className="card-hover rounded-xl border border-ridge bg-surface p-4" style={{ transitionDelay: `${i * 40}ms` }}>
              <p className={`text-[11px] font-bold uppercase tracking-[0.16em] ${x.tone}`}>{x.k}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/90">{x.v}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={140}>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-dim">
          Cómo decirla — di esto
        </h2>
        <div className="space-y-3">
          {p.fase.script.map((s, i) => (
            <ScriptLine key={i} texto={s.texto} nota={s.nota} />
          ))}
        </div>
      </Reveal>
      <Reveal delay={200}>
        <Callout tone="sky" title="Cliente ideal — ancla la oferta a este perfil">
          {POSICION.perfil}
        </Callout>
      </Reveal>
    </Shell>
  );
}

/* ============ 03 · Objeciones ============ */

export function FaseObjeciones(p: ShellProps) {
  const [open, setOpen] = useState<string | null>(OBJECIONES[0].id);
  const causaTone = { Precio: "sky", Riesgo: "coral", Prioridad: "amber" } as const;
  return (
    <Shell {...p}>
      <Reveal>
        <Callout tone="coral" title="Método: clasificar, no defender">
          «Es muy caro» y «lo voy a pensar» se clasifican por su{" "}
          <strong className="text-ink">causa real</strong> — precio, riesgo o prioridad — y se
          responden con diagnóstico, no con defensa.
        </Callout>
      </Reveal>
      <div className="space-y-3">
        {OBJECIONES.map((o, i) => {
          const isOpen = open === o.id;
          const manejada = !!p.checks[o.id];
          return (
            <Reveal key={o.id} delay={i * 70}>
              <div
                className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen ? "border-coral/45 bg-surface" : "border-ridge bg-surface/70"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : o.id)}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left cursor-pointer"
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 text-[11px] font-bold ${
                      manejada
                        ? "border-mint bg-mint/20 text-mint"
                        : isOpen
                          ? "border-coral text-coral"
                          : "border-ridge text-dim"
                    }`}
                  >
                    {manejada ? <IconCheck className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span className="flex-1 font-display text-lg font-bold text-ink">{o.frase}</span>
                  <span className="hidden gap-1.5 sm:flex">
                    {o.causas.map((c) => (
                      <Tag key={c} tone={causaTone[c]}>
                        {c}
                      </Tag>
                    ))}
                  </span>
                  <IconChevron
                    className={`h-4 w-4 shrink-0 text-fog transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="space-y-4 border-t border-ridge/70 px-5 py-4">
                        <p className="text-sm text-fog">
                          <span className="font-semibold text-coral">Diagnóstico: </span>
                          {o.diagnostico}
                        </p>
                        <div className="rounded-lg border border-ridge bg-pine p-4">
                          <p className="font-display text-[15px] leading-relaxed text-ink">{o.respuesta}</p>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            <Check
                              checked={manejada}
                              onToggle={() => p.toggle(o.id)}
                              accent="mint"
                            >
                              <span className="text-xs font-semibold">Marcar como manejada</span>
                            </Check>
                            <CopyBtn text={o.respuesta} label="Copiar respuesta" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal>
        <Callout tone="mint" title="Honestidad como cierre">
          Si la venta no encaja, se dice honestamente:{" "}
          <em className="text-ink">«Con lo que me cuentas, esto todavía no es para ti.»</em>
        </Callout>
      </Reveal>
    </Shell>
  );
}

/* ============ 04 · Precio ============ */

export function FasePrecio(p: ShellProps) {
  return (
    <Shell {...p}>
      <Reveal>
        <div className="overflow-hidden rounded-2xl border border-ridge bg-pine/70">
          <div className="flex items-center justify-between gap-3 border-b border-ridge/70 px-5 py-3.5">
            <h3 className="font-display text-lg font-bold text-ink">
              Lo que cuesta cada cliente <span className="text-fog text-sm font-medium">(para ti, no para el cliente)</span>
            </h3>
            <Tag tone="sky">Analista de Rentabilidad</Tag>
          </div>
          <div className="divide-y divide-ridge/60">
            {COSTOS.map((c, i) => (
              <div key={c.concepto} className="flex items-baseline justify-between gap-4 px-5 py-3 transition-colors hover:bg-raised/40" style={{ transitionDelay: `${i * 30}ms` }}>
                <div>
                  <p className="text-sm font-semibold text-ink">{c.concepto}</p>
                  <p className="text-xs text-fog">{c.detalle}</p>
                </div>
                <p className="font-display text-base font-bold tabular-nums text-sky">
                  {fmtUS(c.monto)}
                </p>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 bg-raised/50 px-5 py-3.5">
              <p className="text-sm font-bold uppercase tracking-wide text-fog">
                Costo económico por cliente
              </p>
              <p className="font-display text-xl font-extrabold tabular-nums text-ink">
                {fmtUS(COSTO_TOTAL)}
              </p>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-5 py-3">
              <p className="text-xs text-fog italic">+ margen de reinversión sobre el precio final</p>
              <p className="font-display text-sm font-bold text-amber">Mínimo negociable: {fmtUS(POSICION.minimo)}</p>
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-dim">
          Cómo decir el precio — di esto
        </h2>
        <div className="space-y-3">
          {p.fase.script.map((s, i) => (
            <ScriptLine key={i} texto={s.texto} nota={s.nota} />
          ))}
        </div>
      </Reveal>
      <Reveal delay={140}>
        <Callout tone="amber" title="Justificación del precio">
          El precio se ancla al <strong className="text-ink">valor del resultado</strong> —{" "}
          {POSICION.resultado.toLowerCase()} — para {POSICION.perfil.toLowerCase()} No al costo de
          producción.
        </Callout>
      </Reveal>
    </Shell>
  );
}

/* ============ 05 · Negociación ============ */

export function FaseNegociacion(p: ShellProps) {
  return (
    <Shell {...p}>
      <Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-mint/35 bg-mint/[0.06] p-5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-mint">
              <IconTarget className="h-4 w-4" /> Flexible
            </p>
            <ul className="mt-3 space-y-2.5">
              {POSICION.flexible.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm leading-snug text-ink/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-coral/35 bg-coral/[0.06] p-5">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-coral">
              <IconShield className="h-4 w-4" /> Firme — línea roja
            </p>
            <ul className="mt-3 space-y-2.5">
              {POSICION.firme.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm leading-snug text-ink/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <div className="relative overflow-hidden rounded-2xl border border-amber/35 bg-gradient-to-r from-amber/[0.1] to-surface p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber">
            Mínimo aceptable
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {fmtUS(POSICION.minimo)}
            </p>
            <p className="text-sm text-fog">por programa de 3 meses · 90 días</p>
          </div>
        </div>
      </Reveal>
      <Reveal delay={140}>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-dim">
          En la mesa — di esto
        </h2>
        <div className="space-y-3">
          {p.fase.script.map((s, i) => (
            <ScriptLine key={i} texto={s.texto} nota={s.nota} />
          ))}
        </div>
      </Reveal>
      <Reveal delay={200}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Callout tone="mint" title="Plan B — tu BATNA">
            {POSICION.planB}
          </Callout>
          <Callout tone="sky" title="La contraparte">
            {POSICION.contraparte} No ataques al competidor: compara mecanismo, plazo y garantía.
          </Callout>
        </div>
      </Reveal>
    </Shell>
  );
}

/* ============ 06 · Cierre ============ */

export function FaseCierre(p: ShellProps) {
  const allDone = p.fase.checks.every((c) => p.checks[c.id]);
  return (
    <Shell {...p}>
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-mint/35 bg-gradient-to-br from-mint/[0.1] to-surface p-6">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-mint">
            <IconFlame className="h-4 w-4" /> Objetivo único de esta llamada
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
            Agendar una llamada de diagnóstico de{" "}
            <span className="text-mint">30 minutos</span> — sin costo y sin compromiso.
          </p>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-dim">
          Cómo cerrar — di esto
        </h2>
        <div className="space-y-3">
          {p.fase.script.map((s, i) => (
            <ScriptLine key={i} texto={s.texto} nota={s.nota} />
          ))}
        </div>
      </Reveal>
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-mint/50 bg-mint/[0.12] p-6 text-center"
          >
            <p className="font-display text-2xl font-extrabold text-mint">
              Diagnóstico agendado. Llamada cerrada.
            </p>
            <p className="mt-1 text-sm text-fog">
              Reinicia el panel para la próxima llamada — el guion estará listo otra vez.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </Shell>
  );
}

/* ============ Tipos compartidos ============ */

export interface ShellProps {
  fase: Fase;
  checks: Record<string, boolean>;
  toggle: (id: string) => void;
  setAll: (ids: string[], v: boolean) => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function renderFase(
  id: FaseId,
  props: ShellProps
) {
  switch (id) {
    case "apertura":
      return <FaseApertura {...props} />;
    case "oferta":
      return <FaseOferta {...props} />;
    case "objeciones":
      return <FaseObjeciones {...props} />;
    case "precio":
      return <FasePrecio {...props} />;
    case "negociacion":
      return <FaseNegociacion {...props} />;
    case "cierre":
      return <FaseCierre {...props} />;
  }
}
