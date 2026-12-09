"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { ROLES_PLANTEL, esCuerpoTecnico, type Integrante } from "@/lib/datos/tipos";
import { borrarIntegrante, guardarIntegrante } from "@/app/admin/acciones";
import { BotonAccion, estiloBoton } from "./Botones";
import { Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type Deporte = Integrante["deporte"];
type Edicion = null | "nuevo" | Integrante;
const DEPORTES: Deporte[] = ["Rugby", "Hockey"];

export default function GestorPlantel({ plantel, categorias }: { plantel: Integrante[]; categorias: Record<string, string[]> }) {
  const [deporte, setDeporte] = useState<Deporte>("Rugby");
  const [deporteForm, setDeporteForm] = useState<Deporte>("Rugby");
  const [edicion, setEdicion] = useState<Edicion>(null);
  const actual = edicion && edicion !== "nuevo" ? edicion : undefined;

  const delDeporte = plantel.filter((i) => i.deporte === deporte);
  const nombresCategorias = categorias[deporte] ?? [];
  // Categorías en el orden de Horarios; al final, las que solo existen en el plantel.
  const grupos = [...new Set([...nombresCategorias, ...delDeporte.map((i) => i.categoria)])]
    .map((c) => ({ categoria: c, integrantes: delDeporte.filter((i) => i.categoria === c) }))
    .filter((g) => g.integrantes.length > 0);

  const abrir = (e: Exclude<Edicion, null>) => {
    setDeporteForm(e === "nuevo" ? deporte : e.deporte);
    setEdicion(e);
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Deporte" className="inline-flex rounded-full border border-line bg-surface p-1">
          {DEPORTES.map((d) => (
            <button
              key={d}
              type="button"
              role="radio"
              aria-checked={deporte === d}
              onClick={() => setDeporte(d)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${deporte === d ? "bg-gold text-black" : "text-muted hover:text-ink"}`}
            >
              {d}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => abrir("nuevo")} className={estiloBoton("primario")}>
          <Plus size={16} aria-hidden /> Agregar persona
        </button>
      </div>

      {grupos.length === 0 ? (
        <Vacio>Todavía no hay nadie cargado en {deporte.toLowerCase()}.</Vacio>
      ) : (
        <div className="flex flex-col gap-8">
          {grupos.map(({ categoria, integrantes }) => (
            <section key={categoria} aria-labelledby={`cat-${categoria}`}>
              <h2 id={`cat-${categoria}`} className="mb-3 font-display text-2xl font-black tracking-wide text-ink uppercase">
                {categoria} <span className="text-base text-muted">({integrantes.length})</span>
              </h2>
              <ul className="flex flex-col gap-2">
                {integrantes.map((i) => (
                  <li key={i.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 md:flex-nowrap">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-ink">{i.nombre}</p>
                      <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
                        <Insignia tono={esCuerpoTecnico(i.rol) ? "alerta" : "neutro"}>{i.rol}</Insignia>
                        {i.puesto}
                      </p>
                    </div>
                    <div className="ml-auto flex gap-2">
                      <BotonAccion accion={borrarIntegrante.bind(null, i.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar a ${i.nombre}`}>
                        <span className="sr-only">Borrar</span>
                      </BotonAccion>
                      <button type="button" onClick={() => abrir(i)} className={estiloBoton("secundario", true)}>
                        <Pencil size={14} aria-hidden /> Editar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <FormularioDialogo
        titulo={actual ? "Editar integrante" : "Agregar persona"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarIntegrante}
        id={actual?.id}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Selector
            etiqueta="Deporte"
            name="deporte"
            required
            opciones={DEPORTES}
            value={deporteForm}
            onChange={(e) => setDeporteForm(e.target.value as Deporte)}
          />
          <Selector
            etiqueta="Categoría"
            name="categoria"
            required
            // Si la categoría guardada ya no existe en Horarios, igual se ofrece para no perderla.
            opciones={[...new Set([...(categorias[deporteForm] ?? []), ...(actual && actual.deporte === deporteForm ? [actual.categoria] : [])])]}
            defaultValue={actual?.categoria}
            key={deporteForm}
          />
        </div>
        <Campo etiqueta="Nombre y apellido" name="nombre" required defaultValue={actual?.nombre} autoComplete="off" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Selector etiqueta="Rol" name="rol" required opciones={ROLES_PLANTEL} defaultValue={actual?.rol ?? "Jugador/a"} />
          <Campo etiqueta="Puesto (opcional)" name="puesto" defaultValue={actual?.puesto} placeholder={deporteForm === "Rugby" ? "Apertura" : "Volante"} />
        </div>
        <p className="rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-neutral-200">
          Esta lista es pública. En categorías de menores, cargá solo al cuerpo técnico o pedí permiso a las familias antes de publicar nombres.
        </p>
      </FormularioDialogo>
    </>
  );
}
