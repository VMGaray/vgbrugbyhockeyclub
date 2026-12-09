"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import FotoConRespaldo from "@/components/FotoConRespaldo";
import type { EtiquetaFoto, FotoGaleria } from "@/lib/datos/tipos";
import Visor from "./Visor";

type GaleriaProps = {
  fotos: FotoGaleria[];
  /**
   * mosaico: todas las fotos con su forma original, en columnas (página /galeria y deportes).
   * bento: pocas fotos en una grilla con una grande (home).
   */
  variante?: "mosaico" | "bento";
  /** Muestra los botones Todas / Rugby / Hockey / Club. */
  filtros?: boolean;
};

const FILTROS: ("Todas" | EtiquetaFoto)[] = ["Todas", "Rugby", "Hockey", "Club"];

/** Grilla de fotos: cada una abre el visor a pantalla completa. */
export default function Galeria({ fotos, variante = "mosaico", filtros = false }: GaleriaProps) {
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("Todas");
  const [abierta, setAbierta] = useState<number | null>(null);
  const visibles = filtro === "Todas" ? fotos : fotos.filter((f) => f.etiqueta === filtro);
  const bento = variante === "bento";

  return (
    <>
      {filtros && (
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filtrar fotos" className="flex flex-wrap gap-2">
            {FILTROS.map((f) => {
              const cantidad = f === "Todas" ? fotos.length : fotos.filter((x) => x.etiqueta === f).length;
              if (cantidad === 0) return null;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filtro === f}
                  onClick={() => setFiltro(f)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors pointer-coarse:min-h-11 ${
                    filtro === f ? "border-gold bg-gold text-black" : "border-line bg-white/5 text-neutral-200 hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  {f} <span className={filtro === f ? "text-black/70" : "text-muted"}>({cantidad})</span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="text-sm text-muted">
            {visibles.length} {visibles.length === 1 ? "foto" : "fotos"}
            {filtro !== "Todas" && ` de ${filtro.toLowerCase()}`}
          </p>
        </div>
      )}

      <ul
        className={
          bento
            ? "grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] md:grid-cols-4 md:auto-rows-[12rem]"
            : "columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4"
        }
      >
        {visibles.map((f, i) => (
          <li
            key={f.id}
            className={
              bento
                ? i === 0
                  ? "col-span-2 row-span-2"
                  : ""
                : "mb-3 break-inside-avoid md:mb-4"
            }
          >
            <button
              type="button"
              onClick={() => setAbierta(i)}
              aria-haspopup="dialog"
              className={`group relative block w-full overflow-hidden rounded-2xl border border-line bg-surface ${bento ? "h-full" : ""}`}
            >
              {bento ? (
                <FotoConRespaldo
                  src={f.src}
                  alt={f.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              ) : (
                <FotoConRespaldo
                  src={f.src}
                  alt={f.alt}
                  width={f.ancho ?? 1200}
                  height={f.alto ?? 900}
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              )}
              {/* Solo un ícono al pasar el mouse: nada de texto encima de las fotos. */}
              <span
                aria-hidden
                className="absolute right-2 bottom-2 flex size-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand size={16} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Visor fotos={visibles} indice={abierta} onCambiar={setAbierta} />
    </>
  );
}
