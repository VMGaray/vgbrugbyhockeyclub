"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff, Pencil, Plus, Star, Trash2 } from "lucide-react";
import type { EtiquetaFoto, FotoGaleria } from "@/lib/datos/tipos";
import { borrarFoto, guardarFoto } from "@/app/admin/acciones";
import { fechaCorta } from "@/lib/formato";
import { BotonAccion, estiloBoton } from "./Botones";
import { AreaTexto, Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type Edicion = null | "nuevo" | FotoGaleria;
const ETIQUETAS: EtiquetaFoto[] = ["Rugby", "Hockey", "Club"];
const FILTROS = ["Todas", ...ETIQUETAS] as const;

export default function GestorGaleria({ fotos, albumes, hoy }: { fotos: FotoGaleria[]; albumes: string[]; hoy: string }) {
  const [edicion, setEdicion] = useState<Edicion>(null);
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("Todas");
  const actual = edicion && edicion !== "nuevo" ? edicion : undefined;
  const visibles = filtro === "Todas" ? fotos : fotos.filter((f) => f.etiqueta === filtro);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Mostrar" className="inline-flex flex-wrap rounded-full border border-line bg-surface p-1">
          {FILTROS.map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={filtro === f}
              onClick={() => setFiltro(f)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${filtro === f ? "bg-gold text-black" : "text-muted hover:text-ink"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setEdicion("nuevo")} className={estiloBoton("primario")}>
          <Plus size={16} aria-hidden /> Nueva foto
        </button>
      </div>

      {visibles.length === 0 ? (
        <Vacio>No hay fotos en esta sección.</Vacio>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibles.map((f) => (
            <li key={f.id} className="flex flex-col overflow-hidden rounded-card border border-line bg-surface">
              <div className="relative aspect-[4/3] bg-white/5">
                <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Insignia tono={f.etiqueta === "Club" ? "neutro" : "alerta"}>{f.etiqueta}</Insignia>
                  {f.destacada && (
                    <Insignia tono="ok">
                      <Star size={12} aria-hidden /> En la home
                    </Insignia>
                  )}
                  <span className="text-xs text-muted">{fechaCorta(f.fecha)}</span>
                </div>
                <div className="min-w-0">
                  <p className="truncate font-bold text-ink">{f.album}</p>
                  <p className="line-clamp-2 text-sm text-muted">{f.alt}</p>
                </div>
                <div className="mt-auto flex justify-end gap-2">
                  <BotonAccion accion={borrarFoto.bind(null, f.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar foto: ${f.alt}`}>
                    <span className="sr-only">Borrar</span>
                  </BotonAccion>
                  <button type="button" onClick={() => setEdicion(f)} className={estiloBoton("secundario", true)}>
                    <Pencil size={14} aria-hidden /> Editar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <FormularioDialogo
        titulo={actual ? "Editar foto" : "Nueva foto"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarFoto}
        id={actual?.id}
      >
        <CamposFoto actual={actual} albumes={albumes} hoy={hoy} filtro={filtro} />
      </FormularioDialogo>
    </>
  );
}

/** Campos del formulario con vista previa: al cargar la foto se guarda su tamaño (para la grilla). */
function CamposFoto({ actual, albumes, hoy, filtro }: { actual?: FotoGaleria; albumes: string[]; hoy: string; filtro: string }) {
  const [src, setSrc] = useState(actual?.src ?? "/fotos/galeria/");
  const [tam, setTam] = useState<{ ancho?: number; alto?: number }>({ ancho: actual?.ancho, alto: actual?.alto });
  const [error, setError] = useState(false);
  const valida = /^\/[^/].*\.(jpe?g|png|webp|avif)$/i.test(src);

  return (
    <>
      <div className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-line bg-white/5">
        {valida && !error ? (
          // eslint-disable-next-line @next/next/no-img-element -- vista previa: hace falta el tamaño real del archivo
          <img
            key={src}
            src={src}
            alt=""
            className="h-full w-full object-contain"
            onLoad={(e) => setTam({ ancho: e.currentTarget.naturalWidth, alto: e.currentTarget.naturalHeight })}
            onError={() => setError(true)}
          />
        ) : (
          <p className="flex flex-col items-center gap-2 px-6 text-center text-sm text-muted">
            <ImageOff aria-hidden />
            {error ? "No encontramos ese archivo en public/. Revisá la ruta." : "Acá vas a ver la foto."}
          </p>
        )}
      </div>
      <Campo
        etiqueta="Archivo"
        name="src"
        required
        value={src}
        onChange={(e) => {
          setSrc(e.target.value.trim());
          setError(false);
        }}
        placeholder="/fotos/galeria/partido.jpg"
        ayuda="Copiá la foto a public/fotos/galeria/ (ideal: 1600 px de ancho, .jpg) y escribí su ruta."
      />
      <input type="hidden" name="ancho" value={tam.ancho ?? ""} />
      <input type="hidden" name="alto" value={tam.alto ?? ""} />
      <AreaTexto
        etiqueta="Qué se ve en la foto"
        name="alt"
        required
        minLength={10}
        defaultValue={actual?.alt}
        placeholder="Line out en la cancha del club contra…"
        ayuda="Una frase. La leen las personas que usan lector de pantalla y ayuda a que Google muestre la foto."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Campo etiqueta="Álbum (partido o evento)" name="album" required list="albumes-galeria" defaultValue={actual?.album} autoComplete="off" />
        <datalist id="albumes-galeria">
          {albumes.map((a) => (
            <option key={a} value={a} />
          ))}
        </datalist>
        <Selector
          etiqueta="Sección"
          name="etiqueta"
          required
          opciones={ETIQUETAS}
          defaultValue={actual?.etiqueta ?? (filtro === "Todas" ? "Club" : filtro)}
        />
        <Campo etiqueta="Fecha" name="fecha" type="date" required defaultValue={actual?.fecha ?? hoy} />
        <Campo etiqueta="Foto de (opcional)" name="credito" defaultValue={actual?.credito} placeholder="Nombre del fotógrafo/a" />
      </div>
      <label className="flex items-start gap-3 rounded-2xl border border-line bg-white/5 p-4 text-sm">
        <input type="checkbox" name="destacada" defaultChecked={actual?.destacada} className="mt-0.5 size-4 accent-gold" />
        <span>
          <span className="font-semibold text-ink">Destacar en la home</span>
          <span className="block text-muted">Las destacadas aparecen en la sección “La vida en el club” (se muestran hasta 5).</span>
        </span>
      </label>
    </>
  );
}
