import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Iconos (SVG inline) ---------- */

type IconProps = { className?: string };

export const IconCopy = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

export const IconCheck = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12.5 9.5 18 20 6.5" />
  </svg>
);

export const IconPlay = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 4.5v15l13-7.5-13-7.5z" />
  </svg>
);

export const IconPause = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);

export const IconReset = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v5h5" />
  </svg>
);

export const IconPhone = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const IconChevron = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const IconArrowR = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconArrowL = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const IconFlame = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3 1.1-2.2 2.6-3.4 2.5-6 2.5 2 5 4.9 5 8.5a5.5 5.5 0 1 1-11 0c0-1.2.5-2.3 1-3 .3 1.5 1 2.5 1 2.5z" />
  </svg>
);

export const IconShield = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z" />
  </svg>
);

export const IconClock = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IconTarget = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" />
  </svg>
);

export const IconNote = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

export const IconX = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const IconPrompter = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="14" rx="2" />
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="M7 9h10M7 12.5h6" />
  </svg>
);

export const IconAnchor = ({ className = "w-4 h-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="3" />
    <path d="M12 22V8" />
    <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
  </svg>
);

/* ---------- Reveal al hacer scroll ---------- */

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in");
            io.disconnect();
          }
        });
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Botón copiar ---------- */

export function CopyBtn({ text, label = "Copiar frase" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard?.writeText(text.replace(/[«»]/g, "")).catch(() => {});
        setOk(true);
        setTimeout(() => setOk(false), 1500);
      }}
      className={`group/cp inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
        ok
          ? "border-mint/60 bg-mint/15 text-mint"
          : "border-ridge bg-raised text-fog hover:text-amber hover:border-amber/50"
      }`}
    >
      {ok ? <IconCheck className="w-3.5 h-3.5" /> : <IconCopy className="w-3.5 h-3.5" />}
      <span>{ok ? "Copiado" : label}</span>
    </button>
  );
}

/* ---------- Check interactivo ---------- */

export function Check({
  checked,
  onToggle,
  children,
  accent = "mint",
}: {
  checked: boolean;
  onToggle: () => void;
  children: ReactNode;
  accent?: "mint" | "amber" | "coral";
}) {
  const ring =
    accent === "mint"
      ? "border-mint bg-mint/20 text-mint"
      : accent === "amber"
        ? "border-amber bg-amber/20 text-amber"
        : "border-coral bg-coral/20 text-coral";
  return (
    <button
      onClick={onToggle}
      className="group flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-200 hover:bg-raised/70 cursor-pointer"
    >
      <span
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition-all duration-300 ${
          checked ? ring : "border-ridge bg-pine group-hover:border-fog/60"
        }`}
      >
        <svg
          className={`h-3 w-3 transition-all duration-300 ${checked ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      </span>
      <span
        className={`text-sm leading-snug transition-colors duration-300 ${
          checked ? "text-fog line-through decoration-fog/40" : "text-ink"
        }`}
      >
        {children}
      </span>
    </button>
  );
}

/* ---------- Barra de progreso ---------- */

export function Bar({ value, tone = "amber" }: { value: number; tone?: "amber" | "mint" | "coral" }) {
  const bg = tone === "mint" ? "bg-mint" : tone === "coral" ? "bg-coral" : "bg-amber";
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-raised">
      <div
        className={`h-full rounded-full ${bg} transition-all duration-700 ease-out`}
        style={{ width: `${Math.round(value * 100)}%` }}
      />
    </div>
  );
}

/* ---------- Etiqueta ---------- */

export function Tag({
  children,
  tone = "fog",
}: {
  children: ReactNode;
  tone?: "fog" | "amber" | "mint" | "coral" | "sky";
}) {
  const map = {
    fog: "border-ridge text-fog bg-raised/60",
    amber: "border-amber/40 text-amber bg-amber/10",
    mint: "border-mint/40 text-mint bg-mint/10",
    coral: "border-coral/40 text-coral bg-coral/10",
    sky: "border-sky/40 text-sky bg-sky/10",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${map[tone]}`}
    >
      {children}
    </span>
  );
}

/* ---------- Frase de guion ---------- */

export function ScriptLine({ texto, nota }: { texto: string; nota?: string }) {
  return (
    <div className="card-hover group relative rounded-xl border border-ridge bg-surface p-4 pl-5">
      <span className="absolute inset-y-3 left-0 w-1 rounded-r bg-amber/80 transition-all duration-300 group-hover:bg-amber" />
      <p className="font-display text-[15px] font-medium leading-relaxed text-ink sm:text-base">
        {texto}
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {nota ? (
          <p className="flex items-start gap-1.5 text-xs text-fog">
            <IconNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-dim" />
            <span className="italic">{nota}</span>
          </p>
        ) : (
          <span />
        )}
        <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <CopyBtn text={texto} />
        </span>
      </div>
    </div>
  );
}

/* ---------- Aviso destacado ---------- */

export function Callout({
  tone,
  title,
  children,
}: {
  tone: "amber" | "coral" | "mint" | "sky";
  title: string;
  children: ReactNode;
}) {
  const map = {
    amber: { border: "border-amber/35", bar: "bg-amber", text: "text-amber", bg: "bg-amber/[0.07]" },
    coral: { border: "border-coral/35", bar: "bg-coral", text: "text-coral", bg: "bg-coral/[0.07]" },
    mint: { border: "border-mint/35", bar: "bg-mint", text: "text-mint", bg: "bg-mint/[0.07]" },
    sky: { border: "border-sky/35", bar: "bg-sky", text: "text-sky", bg: "bg-sky/[0.07]" },
  }[tone];
  return (
    <div className={`relative overflow-hidden rounded-xl border ${map.border} ${map.bg} p-4 pl-5`}>
      <span className={`absolute inset-y-0 left-0 w-1 ${map.bar}`} />
      <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${map.text}`}>{title}</p>
      <div className="mt-1.5 text-sm leading-relaxed text-ink/90">{children}</div>
    </div>
  );
}
