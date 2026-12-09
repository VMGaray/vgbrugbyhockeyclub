"use client";

import { useState } from "react";
import { Clock, MapPin, Pencil, Plus, Trash2, UserRound, X } from "lucide-react";
import type { CategoriaItem, DeporteItem } from "@/lib/datos/tipos";
import { borrarCategoria, guardarCategoria } from "@/app/admin/acciones";
import { BotonAccion, estiloBoton } from "./Botones";
import { Campo, Selector, estiloInput } from "./Campos";
import { Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type Edicion = null | { deporte: string; categoria?: CategoriaItem };

export default function GestorHorarios({ deportes }: { deportes: DeporteItem[] }) {
  const [edicion, setEdicion] = useState<Edicion>(null);
  const actual = edicion?.categoria;

  return (
    <>
      <div className="grid grid-cols-1 gap-8 2xl:grid-cols-2">
        {deportes.map((d) => (
          <section key={d.nombre} aria-labelledby={`dep-${d.nombre}`} className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h2 id={`dep-${d.nombre}`} className="font-display text-3xl font-black text-ink uppercase">
                {d.nombre}
              </h2>
              <button type="button" onClick={() => setEdicion({ deporte: d.nombre })} className={estiloBoton("secundario", true)}>
                <Plus size={14} aria-hidden /> Categoría
              </button>
            </div>
            {d.categorias.length === 0 ? (
              <Vacio>Sin categorías.</Vacio>
            ) : (
              <ul className="flex flex-col gap-3">
                {d.categorias.map((c) => (
                  <li key={c.id} className="rounded-card border border-line bg-surface p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-ink">{c.nombre}</h3>
                        {c.edad && <p className="text-sm text-muted">{c.edad}</p>}
                      </div>
                      <div className="flex gap-2">
                        <BotonAccion accion={borrarCategoria.bind(null, c.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar ${c.nombre}`}>
                          <span className="sr-only">Borrar</span>
                        </BotonAccion>
                        <button type="button" onClick={() => setEdicion({ deporte: d.nombre, categoria: c })} className={estiloBoton("secundario", true)}>
                          <Pencil size={14} aria-hidden /> Editar
                        </button>
                      </div>
                    </div>
                    <ul className="mt-3 flex flex-col gap-1.5 text-sm">
                      {c.horarios.map((h, i) => (
                        <li key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-neutral-200">
                          <span className="flex items-center gap-1.5">
                            <Clock size={14} aria-hidden className="text-gold" /> {h.dias}, {h.hora}
                          </span>
                          {h.lugar && (
                            <span className="flex items-center gap-1 text-muted">
                              <MapPin size={14} aria-hidden /> {h.lugar}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                    {c.entrenadores && (
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                        <UserRound size={14} aria-hidden /> {c.entrenadores.join(", ")}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <FormularioDialogo
        titulo={actual ? `Editar ${actual.nombre}` : "Nueva categoría"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarCategoria}
        id={actual?.id}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Selector etiqueta="Deporte" name="deporte" required opciones={deportes.map((d) => d.nombre)} defaultValue={edicion?.deporte} />
          <Campo etiqueta="Categoría" name="nombre" required defaultValue={actual?.nombre} placeholder="Juveniles" />
          <Campo etiqueta="Edades (opcional)" name="edad" defaultValue={actual?.edad} placeholder="4 a 8 años" />
          <Campo etiqueta="Entrenadores (opcional)" name="entrenadores" defaultValue={actual?.entrenadores?.join(", ")} ayuda="Separados por coma." />
        </div>
        <FilasHorario iniciales={actual?.horarios} />
        <Campo etiqueta="Nota (opcional)" name="nota" defaultValue={actual?.nota} />
      </FormularioDialogo>
    </>
  );
}

/** Filas de horario que se pueden agregar y quitar. Se envían como listas (dias[], hora[], lugar[]). */
function FilasHorario({ iniciales }: { iniciales?: CategoriaItem["horarios"] }) {
  const [filas, setFilas] = useState(() =>
    (iniciales?.length ? iniciales : [{ dias: "", hora: "" }]).map((h, i) => ({ clave: i, ...h })),
  );
  const [siguiente, setSiguiente] = useState(filas.length);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1.5 text-sm font-semibold text-neutral-200">
        Horarios <span className="text-gold" aria-hidden>*</span>
      </legend>
      <p className="-mt-1 text-xs text-muted">
        Escribí los días como “Martes y jueves” o “Sábados”: así la agenda semanal los ubica en cada día.
      </p>
      {filas.map((f, i) => (
        <div key={f.clave} className="grid grid-cols-[1fr_auto] gap-2 rounded-2xl border border-line p-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:border-0 sm:p-0">
          <input name="dias" aria-label={`Días del horario ${i + 1}`} placeholder="Martes y jueves" defaultValue={f.dias} required className={estiloInput} />
          <button
            type="button"
            onClick={() => setFilas(filas.filter((x) => x.clave !== f.clave))}
            disabled={filas.length === 1}
            aria-label={`Quitar horario ${i + 1}`}
            className="row-span-3 self-center rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-crimson-bright disabled:opacity-30 sm:order-last sm:row-span-1"
          >
            <X size={18} aria-hidden />
          </button>
          <input name="hora" aria-label={`Hora del horario ${i + 1}`} placeholder="19:00 a 21:00 hs" defaultValue={f.hora} required className={estiloInput} />
          <input name="lugar" aria-label={`Lugar del horario ${i + 1} (opcional)`} placeholder="Lugar (opcional)" defaultValue={f.lugar} className={estiloInput} />
        </div>
      ))}
      <button
        type="button"
        onClick={() => {
          setFilas([...filas, { clave: siguiente, dias: "", hora: "" }]);
          setSiguiente(siguiente + 1);
        }}
        className={`${estiloBoton("fantasma", true)} self-start`}
      >
        <Plus size={14} aria-hidden /> Agregar horario
      </button>
    </fieldset>
  );
}
