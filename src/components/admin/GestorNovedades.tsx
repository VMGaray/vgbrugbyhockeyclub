"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import FotoConRespaldo from "@/components/FotoConRespaldo";
import type { NovedadItem } from "@/lib/datos/tipos";
import { borrarNovedad, guardarNovedad } from "@/app/admin/acciones";
import { fechaCorta } from "@/lib/formato";
import { BotonAccion, estiloBoton } from "./Botones";
import { AreaTexto, Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

/** `null` = diálogo cerrado; `"nueva"` = creando; un objeto = editando. */
type Edicion = null | "nueva" | NovedadItem;

export default function GestorNovedades({ novedades, hoy }: { novedades: NovedadItem[]; hoy: string }) {
  const [edicion, setEdicion] = useState<Edicion>(null);
  const actual = edicion && edicion !== "nueva" ? edicion : undefined;

  return (
    <>
      <div className="mb-6 flex justify-end">
        <button type="button" onClick={() => setEdicion("nueva")} className={estiloBoton("primario")}>
          <Plus size={16} aria-hidden /> Nueva novedad
        </button>
      </div>

      {novedades.length === 0 ? (
        <Vacio>Todavía no hay novedades publicadas.</Vacio>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {novedades.map((n) => (
            <li key={n.id} className="flex flex-col overflow-hidden rounded-card border border-line bg-surface">
              <div className="relative h-40">
                <FotoConRespaldo src={n.foto} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                <span className="absolute top-3 left-3">
                  <Insignia tono="neutro">{n.etiqueta}</Insignia>
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5 pt-2">
                <p className="text-xs font-semibold text-gold">{fechaCorta(n.fecha)}</p>
                <h2 className="font-bold text-ink">{n.titulo}</h2>
                <p className="line-clamp-3 text-sm text-muted">{n.resumen}</p>
                <div className="mt-auto flex justify-end gap-2 pt-3">
                  <BotonAccion accion={borrarNovedad.bind(null, n.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar “${n.titulo}”`}>
                    Borrar
                  </BotonAccion>
                  <button type="button" onClick={() => setEdicion(n)} className={estiloBoton("secundario", true)}>
                    <Pencil size={14} aria-hidden /> Editar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <FormularioDialogo
        titulo={actual ? "Editar novedad" : "Nueva novedad"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarNovedad}
        id={actual?.id}
        textoGuardar={actual ? "Guardar cambios" : "Publicar"}
      >
        <Campo etiqueta="Título" name="titulo" required minLength={4} maxLength={120} defaultValue={actual?.titulo} />
        <AreaTexto etiqueta="Resumen" name="resumen" required minLength={10} maxLength={400} defaultValue={actual?.resumen} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Campo
            etiqueta="Fecha"
            name="fecha"
            type="date"
            required
            defaultValue={actual?.fecha ?? hoy}
          />
          <Selector etiqueta="Etiqueta" name="etiqueta" required opciones={["Club", "Rugby", "Hockey", "Socios"]} defaultValue={actual?.etiqueta ?? "Club"} />
        </div>
        <Campo
          etiqueta="Foto"
          name="foto"
          placeholder="/fotos/mi-foto.jpg"
          defaultValue={actual?.foto}
          ayuda="Ruta de una imagen guardada en la carpeta public del proyecto. Si queda vacía se usa la foto aérea del club."
        />
        <Campo etiqueta="Link (opcional)" name="url" type="url" placeholder="https://instagram.com/p/…" defaultValue={actual?.url} />
      </FormularioDialogo>
    </>
  );
}
