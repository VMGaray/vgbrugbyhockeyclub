"use client";

/**
 * Avisos del portal: la campanita del encabezado (con su panel desplegable)
 * y la lista completa de /socio/avisos.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition, type MouseEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Bell,
  CalendarDays,
  CheckCheck,
  CreditCard,
  HeartPulse,
  Megaphone,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { consultarAvisos, marcarAvisosLeidos } from "@/app/socio/acciones";
import { haceCuanto, NOMBRE_TIPO_AVISO } from "@/lib/datos/avisos";
import type { ResumenAvisos } from "@/lib/datos/resumen-avisos";
import type { AvisoSocio, TipoAviso } from "@/lib/datos/tipos";
import Tabs from "@/components/ui/Tabs";

/** Cada cuánto la campanita pregunta si hay avisos nuevos (solo con la pestaña visible). */
const SONDEO_MS = 60_000;

const ESTILO_TIPO: Record<TipoAviso, { icono: LucideIcon; tono: string }> = {
  comunicado: { icono: Megaphone, tono: "border-gold/30 bg-gold/10 text-gold" },
  cuota: { icono: CreditCard, tono: "border-crimson/40 bg-crimson/15 text-crimson-bright" },
  pago: { icono: BadgeCheck, tono: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" },
  quincho: { icono: CalendarDays, tono: "border-sky-400/30 bg-sky-400/10 text-sky-300" },
  tienda: { icono: ShoppingBag, tono: "border-gold/30 bg-gold/10 text-gold" },
  mencion: { icono: Award, tono: "border-gold/40 bg-gold/15 text-gold-bright" },
  apto: { icono: HeartPulse, tono: "border-crimson/40 bg-crimson/15 text-crimson-bright" },
};

export function IconoAviso({ tipo, grande = false }: { tipo: TipoAviso; grande?: boolean }) {
  const { icono: Icono, tono } = ESTILO_TIPO[tipo];
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-2xl border ${tono} ${grande ? "size-11" : "size-9"}`}>
      <Icono size={grande ? 20 : 17} aria-hidden />
    </span>
  );
}

const esExterno = (enlace: string) => /^https:\/\//.test(enlace);

/**
 * Abre el enlace del aviso. Si no estaba leído, primero lo marca (así el contador
 * baja antes de llegar a la otra pantalla).
 */
function useAbrirAviso(alAbrir?: () => void) {
  const router = useRouter();
  const [, iniciar] = useTransition();
  return (aviso: AvisoSocio) => (e: MouseEvent<HTMLAnchorElement>) => {
    alAbrir?.();
    if (aviso.leido || !aviso.enlace) return;
    if (esExterno(aviso.enlace)) {
      void marcarAvisosLeidos([aviso.id]);
      return;
    }
    e.preventDefault();
    const enlace = aviso.enlace;
    iniciar(async () => {
      await marcarAvisosLeidos([aviso.id]);
      router.push(enlace);
    });
  };
}

/** Link del aviso: rutas internas con el router de Next; links externos en otra pestaña. */
function EnlaceAviso({
  enlace,
  onClick,
  className,
  children,
}: {
  enlace: string;
  onClick: (e: MouseEvent<HTMLAnchorElement>) => void;
  className: string;
  children: ReactNode;
}) {
  if (esExterno(enlace)) {
    return (
      <a href={enlace} onClick={onClick} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={enlace} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

/* ───────────── Campanita ───────────── */

export function Campanita({ inicial }: { inicial: ResumenAvisos }) {
  const idPanel = useId();
  const idTitulo = useId();
  const panel = useRef<HTMLDivElement>(null);
  const [sondeo, setSondeo] = useState<ResumenAvisos | null>(null);
  const [anterior, setAnterior] = useState(inicial);
  const [pendiente, iniciar] = useTransition();

  // Si el servidor manda datos nuevos (tras marcar como leído, por ejemplo), ganan sobre el último sondeo.
  if (anterior !== inicial) {
    setAnterior(inicial);
    setSondeo(null);
  }
  const { recientes, noLeidos } = sondeo ?? inicial;

  useEffect(() => {
    const consultar = async () => {
      if (document.visibilityState !== "visible") return;
      const r = await consultarAvisos().catch(() => null);
      if (r) setSondeo(r);
    };
    const intervalo = setInterval(consultar, SONDEO_MS);
    document.addEventListener("visibilitychange", consultar);
    return () => {
      clearInterval(intervalo);
      document.removeEventListener("visibilitychange", consultar);
    };
  }, []);

  const cerrar = () => panel.current?.hidePopover();
  const abrir = useAbrirAviso(cerrar);
  const etiqueta = noLeidos ? `Avisos: ${noLeidos} sin leer` : "Avisos: ninguno sin leer";

  return (
    <>
      <button
        type="button"
        popoverTarget={idPanel}
        aria-label={etiqueta}
        title="Avisos"
        className="relative rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-gold pointer-coarse:p-2.5"
      >
        <Bell size={20} aria-hidden className={noLeidos ? "motion-safe:animate-[campanita_1.2s_ease-in-out_1]" : undefined} />
        {noLeidos > 0 && (
          <span
            aria-hidden
            className="absolute top-0.5 right-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-crimson px-1 text-[10px] leading-4.5 font-bold text-white ring-2 ring-obsidian"
          >
            {noLeidos > 9 ? "9+" : noLeidos}
          </span>
        )}
      </button>
      {/* Anuncio para lectores de pantalla cuando llegan avisos nuevos con la página abierta. */}
      <span className="sr-only" role="status">
        {sondeo && sondeo.noLeidos > inicial.noLeidos ? `Tenés ${sondeo.noLeidos} avisos sin leer` : ""}
      </span>

      {/* popover nativo: se cierra con Escape o tocando afuera, y el foco vuelve a la campanita. */}
      <div
        ref={panel}
        id={idPanel}
        popover="auto"
        role="dialog"
        aria-labelledby={idTitulo}
        className="fixed inset-auto top-18 right-3 left-3 m-0 max-h-[calc(100dvh-11rem)] md:max-h-[min(34rem,calc(100dvh-6rem))] overflow-y-auto overscroll-contain rounded-card border border-line bg-surface/95 p-0 text-ink shadow-2xl shadow-black/70 backdrop-blur-xl sm:left-auto sm:w-[26rem] md:right-[max(2rem,calc((100vw-72rem)/2+2rem))]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface/95 px-5 py-4 backdrop-blur-xl">
          <h2 id={idTitulo} className="font-display text-xl font-black tracking-wide uppercase">
            Avisos
            {noLeidos > 0 && <span className="ml-2 align-middle font-sans text-xs font-semibold tracking-normal text-gold normal-case">{noLeidos} sin leer</span>}
          </h2>
          {noLeidos > 0 && (
            <button
              type="button"
              disabled={pendiente}
              onClick={() => iniciar(async () => void (await marcarAvisosLeidos()))}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:bg-white/5 hover:text-gold disabled:opacity-50 pointer-coarse:min-h-10"
            >
              <CheckCheck size={14} aria-hidden /> {pendiente ? "Marcando…" : "Marcar todo leído"}
            </button>
          )}
        </div>

        {recientes.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted">No tenés avisos por ahora.</p>
        ) : (
          <ul className="divide-y divide-line">
            {recientes.map((a) => (
              <li key={a.id}>
                <FilaAviso aviso={a} onAbrir={abrir(a)} onCerrar={cerrar} />
              </li>
            ))}
          </ul>
        )}

        <div className="sticky bottom-0 border-t border-line bg-surface/95 p-2 backdrop-blur-xl">
          <Link
            href="/socio/avisos"
            onClick={cerrar}
            className="flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-gold transition-colors hover:bg-gold/10"
          >
            Ver todos los avisos <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </>
  );
}

/** Fila compacta del panel de la campanita. */
function FilaAviso({ aviso, onAbrir, onCerrar }: { aviso: AvisoSocio; onAbrir: (e: MouseEvent<HTMLAnchorElement>) => void; onCerrar: () => void }) {
  const contenido = (
    <>
      <IconoAviso tipo={aviso.tipo} />
      <span className="min-w-0 flex-1">
        <span className={`block text-sm leading-snug ${aviso.leido ? "font-medium text-neutral-300" : "font-bold text-ink"}`}>
          {!aviso.leido && <span className="sr-only">Sin leer: </span>}
          {aviso.titulo}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-xs text-muted">{aviso.mensaje}</span>
        <span className="mt-1 block text-[11px] font-medium text-neutral-400">
          {NOMBRE_TIPO_AVISO[aviso.tipo]} · {haceCuanto(aviso.fecha)}
        </span>
      </span>
      {!aviso.leido && <span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full bg-gold shadow-glow-gold" />}
    </>
  );
  const clases = `flex w-full items-start gap-3 px-5 py-3.5 text-left transition-colors hover:bg-white/5 ${aviso.leido ? "" : "bg-gold/[0.04]"}`;

  if (aviso.enlace) {
    return (
      <EnlaceAviso enlace={aviso.enlace} onClick={onAbrir} className={clases}>
        {contenido}
      </EnlaceAviso>
    );
  }
  // Sin enlace: abre la lista completa, donde se lee entero.
  return (
    <Link href="/socio/avisos" onClick={onCerrar} className={clases}>
      {contenido}
    </Link>
  );
}

/* ───────────── Lista completa (/socio/avisos) ───────────── */

const FILTROS = ["Todos", "Sin leer"] as const;
type Filtro = (typeof FILTROS)[number];

export function ListaAvisos({ avisos }: { avisos: AvisoSocio[] }) {
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  const [pendiente, iniciar] = useTransition();
  const abrir = useAbrirAviso();
  const noLeidos = avisos.filter((a) => !a.leido).length;
  const visibles = filtro === "Todos" ? avisos : avisos.filter((a) => !a.leido);

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Tabs opciones={FILTROS} valor={filtro} onChange={setFiltro} etiqueta="Filtrar avisos">
          {() => null}
        </Tabs>
        {noLeidos > 0 && (
          <button
            type="button"
            disabled={pendiente}
            onClick={() => iniciar(async () => void (await marcarAvisosLeidos()))}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/10 disabled:opacity-50"
          >
            <CheckCheck size={16} aria-hidden /> {pendiente ? "Marcando…" : `Marcar los ${noLeidos} como leídos`}
          </button>
        )}
      </div>

      {visibles.length === 0 ? (
        <p className="rounded-card border border-dashed border-line p-10 text-center text-muted">
          {filtro === "Sin leer" ? "¡Estás al día! No tenés avisos sin leer." : "Todavía no recibiste avisos."}
        </p>
      ) : (
        <ul className="flex flex-col gap-3" aria-label={filtro === "Sin leer" ? "Avisos sin leer" : "Todos los avisos"}>
          {visibles.map((a) => (
            <li key={a.id}>
              <TarjetaAviso aviso={a} onAbrir={abrir(a)} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function TarjetaAviso({ aviso, onAbrir }: { aviso: AvisoSocio; onAbrir: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  const [pendiente, iniciar] = useTransition();
  return (
    <article
      className={`flex gap-4 rounded-card border p-5 transition-colors ${
        aviso.leido ? "border-line bg-surface/70" : "border-gold/30 bg-surface shadow-[inset_3px_0_0_var(--color-gold)]"
      }`}
    >
      <IconoAviso tipo={aviso.tipo} grande />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted">
          <span className="font-semibold text-neutral-300">{NOMBRE_TIPO_AVISO[aviso.tipo]}</span>
          <span aria-hidden>·</span>
          <time dateTime={aviso.fecha}>{haceCuanto(aviso.fecha)}</time>
          {aviso.importante && <span className="rounded-full bg-crimson/20 px-2 py-0.5 font-semibold text-red-300">Importante</span>}
          {!aviso.leido && <span className="rounded-full bg-gold px-2 py-0.5 font-bold text-black">Nuevo</span>}
        </div>
        <h2 className={`mt-1 text-lg leading-snug ${aviso.leido ? "font-semibold text-neutral-200" : "font-bold text-ink"}`}>{aviso.titulo}</h2>
        <p className="mt-1 text-sm whitespace-pre-line text-neutral-300">{aviso.mensaje}</p>

        {(aviso.enlace || !aviso.leido) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {aviso.enlace && (
              <EnlaceAviso
                enlace={aviso.enlace}
                onClick={onAbrir}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-gold-bright"
              >
                Ver más <span className="sr-only">sobre {aviso.titulo}</span>
                <ArrowRight size={14} aria-hidden />
              </EnlaceAviso>
            )}
            {!aviso.leido && (
              <button
                type="button"
                disabled={pendiente}
                onClick={() => iniciar(async () => void (await marcarAvisosLeidos([aviso.id])))}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-ink disabled:opacity-50"
              >
                <CheckCheck size={15} aria-hidden /> {pendiente ? "Marcando…" : "Marcar como leído"}
                <span className="sr-only">: {aviso.titulo}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
