"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { Mencion } from "@/lib/datos/tipos";
import { borrarMencion, guardarMencion } from "@/app/admin/acciones";
import { fechaCorta } from "@/lib/formato";
import { BotonAccion, estiloBoton } from "./Botones";
import { AreaTexto, Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type Edicion = null | "nuevo" | Mencion;
type Props = { menciones: Mencion[]; socios: { id: string; nombre: string }[]; hoy: string };

export default function GestorMenciones({ menciones, socios, hoy }: Props) {
  const [edicion, setEdicion] = useState<Edicion>(null);
  const actual = edicion && edicion !== "nuevo" ? edicion : undefined;

  return (
    <>
      <div className="mb-6 flex justify-end">
        <button type="button" onClick={() => setEdicion("nuevo")} className={estiloBoton("primario")}>
          <Plus size={16} aria-hidden /> Nueva mención
        </button>
      </div>

      {menciones.length === 0 ? (
        <Vacio>Todavía no hay menciones cargadas.</Vacio>
      ) : (
        <ul className="flex flex-col gap-3">
          {menciones.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center gap-4 rounded-card border border-line bg-surface p-4 md:flex-nowrap">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Insignia tono={m.tipo === "Premio" ? "alerta" : "neutro"}>{m.tipo}</Insignia>
                  <span className="text-xs text-muted">{fechaCorta(m.fecha)}</span>
                </div>
                <p className="mt-1 truncate font-bold text-ink">{m.titulo}</p>
                <p className="truncate text-sm text-muted">{m.socioNombre}</p>
              </div>
              <div className="ml-auto flex gap-2">
                <BotonAccion accion={borrarMencion.bind(null, m.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar ${m.titulo}`}>
                  <span className="sr-only">Borrar</span>
                </BotonAccion>
                <button type="button" onClick={() => setEdicion(m)} className={estiloBoton("secundario", true)}>
                  <Pencil size={14} aria-hidden /> Editar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <FormularioDialogo
        titulo={actual ? "Editar mención" : "Nueva mención"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarMencion}
        id={actual?.id}
      >
        <Selector etiqueta="Socio" name="socioId" required defaultValue={actual?.socioId} opciones={socios.map((s) => ({ valor: s.id, texto: s.nombre }))} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Selector etiqueta="Tipo" name="tipo" required defaultValue={actual?.tipo} opciones={["Premio", "Mención", "Convocatoria", "Logro"]} />
          <Campo etiqueta="Fecha" name="fecha" type="date" required defaultValue={actual?.fecha ?? hoy} />
        </div>
        <Campo etiqueta="Título" name="titulo" required defaultValue={actual?.titulo} placeholder="Mejor jugador de la temporada" />
        <AreaTexto etiqueta="Detalle (opcional)" name="detalle" defaultValue={actual?.detalle} />
      </FormularioDialogo>
    </>
  );
}
