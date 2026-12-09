import type { ReactNode } from "react";

/** Título de cada pantalla del panel. */
export default function Encabezado({ eyebrow, titulo, descripcion, accion }: { eyebrow?: string; titulo: string; descripcion?: ReactNode; accion?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-col gap-4 pt-6 md:flex-row md:items-end md:justify-between lg:pt-10">
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">{eyebrow ?? "Administración"}</p>
        <h1 className="mt-1 font-display text-4xl leading-none font-black text-ink uppercase md:text-5xl">{titulo}</h1>
        {descripcion && <p className="mt-3 max-w-2xl text-muted">{descripcion}</p>}
      </div>
      {accion && <div className="shrink-0">{accion}</div>}
    </header>
  );
}

/** Placeholder mientras carga el contenido (se ve un instante al navegar). */
export function Esqueleto({ filas = 4 }: { filas?: number }) {
  return (
    <div aria-busy="true" aria-label="Cargando" className="flex flex-col gap-3">
      {Array.from({ length: filas }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-card border border-line bg-surface/60" />
      ))}
    </div>
  );
}

/** Insignia de estado (al día, vencida, pendiente…). */
export function Insignia({ tono, children }: { tono: "ok" | "alerta" | "peligro" | "neutro"; children: ReactNode }) {
  const tonos = {
    ok: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    alerta: "border-gold/30 bg-gold/15 text-gold",
    peligro: "border-crimson/40 bg-crimson/15 text-crimson-bright",
    neutro: "border-line bg-white/5 text-neutral-300",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${tonos[tono]}`}>
      {children}
    </span>
  );
}

export function Vacio({ children }: { children: ReactNode }) {
  return <p className="rounded-card border border-dashed border-line p-8 text-center text-muted">{children}</p>;
}
