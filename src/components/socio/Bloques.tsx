import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, ArrowRight, BellRing, Clock, Megaphone, type LucideIcon } from "lucide-react";
import { formatearPesos, fechaCorta } from "@/lib/formato";
import { cuandoRelativo, type SituacionCuota } from "@/lib/datos/cuota";

/** Título de cada pantalla del portal. */
export function TituloPortal({ eyebrow, titulo, descripcion }: { eyebrow?: string; titulo: ReactNode; descripcion?: ReactNode }) {
  return (
    <header className="mb-8 pt-2 md:pt-6">
      {eyebrow && <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">{eyebrow}</p>}
      <h1 className="mt-1 font-display text-4xl leading-none font-black text-ink uppercase md:text-6xl">{titulo}</h1>
      {descripcion && <p className="mt-3 max-w-2xl text-muted">{descripcion}</p>}
    </header>
  );
}

export function TituloSeccion({ id, children, accion }: { id?: string; children: ReactNode; accion?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 id={id} className="font-display text-2xl font-black tracking-wide text-ink uppercase">
        {children}
      </h2>
      {accion}
    </div>
  );
}

/** Tarjeta-link del inicio del portal. */
export function TarjetaResumen({
  href,
  icono: Icono,
  titulo,
  valor,
  detalle,
  tono = "neutro",
}: {
  href: string;
  icono: LucideIcon;
  titulo: string;
  valor: ReactNode;
  detalle?: ReactNode;
  tono?: "neutro" | "ok" | "alerta" | "peligro";
}) {
  const tonos = {
    neutro: "border-gold/20 bg-gold/10 text-gold",
    ok: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    alerta: "border-gold/30 bg-gold/15 text-gold",
    peligro: "border-crimson/40 bg-crimson/15 text-crimson-bright",
  };
  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 rounded-card border border-line bg-surface/90 p-5 transition-all hover:-translate-y-0.5 hover:border-gold/40 motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`flex size-11 items-center justify-center rounded-2xl border ${tonos[tono]}`}>
          <Icono size={20} aria-hidden />
        </span>
        <ArrowRight size={18} aria-hidden className="text-neutral-600 transition-all group-hover:text-gold motion-safe:group-hover:translate-x-0.5" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-muted">{titulo}</p>
        <p className="mt-0.5 truncate font-display text-2xl font-black text-ink uppercase">{valor}</p>
        {detalle && <p className="mt-0.5 text-sm text-muted">{detalle}</p>}
      </div>
    </Link>
  );
}

/** Aviso de pago: aparece si la cuota está vencida, por vencer o con un pago en revisión. */
export function AvisoCuota({
  situacion,
  venceEl,
  pagosEnRevision,
  conBoton = true,
  className = "mb-8",
}: {
  situacion: SituacionCuota;
  venceEl: string;
  pagosEnRevision: number;
  conBoton?: boolean;
  className?: string;
}) {
  if (pagosEnRevision > 0) {
    return (
      <Aviso className={className} tono="info" icono={Clock} titulo="Tu pago está en revisión">
        La comisión lo confirma en las próximas 48 hs hábiles. Cuando lo aprueben, se actualiza tu vencimiento.
      </Aviso>
    );
  }
  if (situacion.estado === "vencida") {
    return (
      <Aviso
        className={className}
        tono="peligro"
        icono={AlertTriangle}
        titulo={`Tu cuota venció ${cuandoRelativo(situacion.dias)}`}
        accion={conBoton ? <BotonAviso href="/socio/cuota">Pagar ahora</BotonAviso> : undefined}
      >
        Debés {situacion.mesesAdeudados === 1 ? "1 mes" : `${situacion.mesesAdeudados} meses`} (aprox. {formatearPesos(situacion.deuda)}).
        Regularizala para seguir jugando y usar el quincho.
      </Aviso>
    );
  }
  if (situacion.estado === "por_vencer") {
    return (
      <Aviso
        className={className}
        tono="alerta"
        icono={BellRing}
        titulo={`Tu cuota vence ${cuandoRelativo(situacion.dias)}`}
        accion={conBoton ? <BotonAviso href="/socio/cuota">Pagar</BotonAviso> : undefined}
      >
        Vence el {fechaCorta(venceEl)}. Si ya pagaste, informalo así no se corta tu carnet.
      </Aviso>
    );
  }
  return null;
}

/** Comunicado importante sin leer: se destaca arriba del inicio hasta que el socio lo lee. */
export function ComunicadoDestacado({ titulo, mensaje, otros }: { titulo: string; mensaje: string; otros: number }) {
  return (
    <Aviso
      className="mb-4"
      tono="alerta"
      icono={Megaphone}
      titulo={titulo}
      accion={<BotonAviso href="/socio/avisos">{otros > 0 ? `Ver los ${otros + 1} avisos` : "Ver aviso"}</BotonAviso>}
    >
      {mensaje}
    </Aviso>
  );
}

function BotonAviso({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-gold">
      {children} <ArrowRight size={14} aria-hidden />
    </Link>
  );
}

function Aviso({
  className,
  tono,
  icono: Icono,
  titulo,
  children,
  accion,
}: {
  className?: string;
  tono: "info" | "alerta" | "peligro";
  icono: LucideIcon;
  titulo: string;
  children: ReactNode;
  accion?: ReactNode;
}) {
  const tonos = {
    info: "border-sky-400/30 bg-sky-400/10 text-sky-300",
    alerta: "border-gold/40 bg-gold/10 text-gold",
    peligro: "border-crimson/50 bg-crimson/15 text-crimson-bright",
  };
  return (
    <div role="status" className={`flex flex-col gap-4 rounded-card border p-5 sm:flex-row sm:items-center ${tonos[tono]} ${className ?? ""}`}>
      <Icono size={24} aria-hidden className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="font-bold">{titulo}</p>
        <p className="text-sm text-neutral-300">{children}</p>
      </div>
      {accion}
    </div>
  );
}
