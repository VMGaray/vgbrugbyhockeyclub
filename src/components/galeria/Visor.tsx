"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { formatearFecha } from "@/lib/club";
import type { FotoGaleria } from "@/lib/datos/tipos";

type VisorProps = {
  fotos: FotoGaleria[];
  /** Posición de la foto abierta; null = cerrado. */
  indice: number | null;
  onCambiar: (indice: number | null) => void;
};

const boton =
  "flex size-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-gold/60 hover:text-gold";

/**
 * Foto ampliada a pantalla completa. Usa <dialog> nativo: atrapa el foco, cierra con Esc
 * y, al cerrar, el navegador devuelve el foco a la miniatura que lo abrió.
 * Flechas del teclado o deslizar el dedo para pasar de foto.
 */
export default function Visor({ fotos, indice, onCambiar }: VisorProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const inicioToque = useRef<number | null>(null);
  const abierto = indice !== null;
  const foto = abierto ? fotos[indice] : undefined;
  const total = fotos.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  const mover = (paso: number) => indice !== null && onCambiar((indice + paso + total) % total);

  return (
    <dialog
      ref={ref}
      onClose={() => onCambiar(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") mover(1);
        if (e.key === "ArrowLeft") mover(-1);
      }}
      onTouchStart={(e) => (inicioToque.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (inicioToque.current === null) return;
        const dx = e.changedTouches[0].clientX - inicioToque.current;
        inicioToque.current = null;
        if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
      }}
      aria-label={foto ? `Foto ${indice! + 1} de ${total}: ${foto.alt}` : "Foto ampliada"}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
    >
      {foto && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 pt-4 md:px-6">
            <p className="text-sm font-semibold tabular-nums text-neutral-300" aria-hidden>
              {indice! + 1} / {total}
            </p>
            <button type="button" onClick={() => onCambiar(null)} aria-label="Cerrar" className={boton} autoFocus>
              <X size={22} aria-hidden />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image
              key={foto.src}
              src={foto.src}
              alt={foto.alt}
              fill
              sizes="100vw"
              className="object-contain p-2 md:p-6"
            />
            {total > 1 && (
              <>
                <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className={`${boton} absolute top-1/2 left-2 -translate-y-1/2 md:left-6`}>
                  <ChevronLeft size={24} aria-hidden />
                </button>
                <button type="button" onClick={() => mover(1)} aria-label="Foto siguiente" className={`${boton} absolute top-1/2 right-2 -translate-y-1/2 md:right-6`}>
                  <ChevronRight size={24} aria-hidden />
                </button>
              </>
            )}
          </div>

          <div className="mx-auto w-full max-w-3xl px-5 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center">
            <p className="text-base text-neutral-100">{foto.alt}</p>
            <p className="mt-1 text-sm text-neutral-400">
              {foto.album} · <time dateTime={foto.fecha}>{formatearFecha(foto.fecha).corta}</time>
              {foto.credito && <> · Foto: {foto.credito}</>}
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
