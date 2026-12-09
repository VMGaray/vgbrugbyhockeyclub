"use client";

import { useId, useState } from "react";
import { Home, Pencil, Plane, Plus, Trash2 } from "lucide-react";
import type { PartidoItem } from "@/lib/datos/tipos";
import type { Partido } from "@/lib/club";
import { formatearFecha } from "@/lib/club";
import { borrarPartido, guardarPartido } from "@/app/admin/acciones";
import { BotonAccion, estiloBoton } from "./Botones";
import { Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type Edicion = null | "nuevo" | PartidoItem;
const DEPORTES: Partido["deporte"][] = ["Rugby", "Hockey"];

export default function GestorFixture({
  partidos,
  categorias,
  hoy,
}: {
  partidos: PartidoItem[];
  categorias: Record<string, string[]>;
  hoy: string;
}) {
  const [deporte, setDeporte] = useState<Partido["deporte"]>("Rugby");
  const [edicion, setEdicion] = useState<Edicion>(null);
  const [deporteForm, setDeporteForm] = useState<Partido["deporte"]>("Rugby");
  const listaCategorias = useId();
  const actual = edicion && edicion !== "nuevo" ? edicion : undefined;

  const delDeporte = partidos.filter((p) => p.deporte === deporte);
  const proximos = delDeporte.filter((p) => p.fecha >= hoy);
  const jugados = delDeporte.filter((p) => p.fecha < hoy).reverse();

  const abrir = (e: Exclude<Edicion, null>) => {
    setDeporteForm(e === "nuevo" ? deporte : e.deporte);
    setEdicion(e);
  };

  const lista = (items: PartidoItem[], titulo: string) => (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-2xl font-black tracking-wide text-ink uppercase">{titulo}</h2>
      {items.length === 0 ? (
        <Vacio>No hay partidos.</Vacio>
      ) : (
        <ol className="flex flex-col gap-3">
          {items.map((p) => {
            const f = formatearFecha(p.fecha);
            return (
              <li key={p.id} className="flex flex-wrap items-center gap-4 rounded-card border border-line bg-surface p-4 md:flex-nowrap">
                <time dateTime={p.fecha} className="flex w-16 shrink-0 flex-col items-center rounded-2xl bg-surface-2 py-2">
                  <span className="font-display text-3xl leading-none font-black text-ink">{f.dia}</span>
                  <span className="text-xs font-semibold tracking-wider text-gold uppercase">{f.mes}</span>
                </time>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                    {p.categoria}
                    {p.hora && ` · ${p.hora} hs`}
                  </p>
                  <p className="truncate text-lg font-bold text-ink">
                    VGB <span className="text-muted">vs</span> {p.rival}
                  </p>
                  {p.lugar && <p className="truncate text-sm text-muted">{p.lugar}</p>}
                </div>
                {p.resultado ? (
                  <span className="font-display text-2xl font-black text-gold">{p.resultado}</span>
                ) : (
                  <Insignia tono={p.condicion === "Local" ? "alerta" : "neutro"}>
                    {p.condicion === "Local" ? <Home size={12} aria-hidden /> : <Plane size={12} aria-hidden />}
                    {p.condicion}
                  </Insignia>
                )}
                <div className="ml-auto flex gap-2">
                  <BotonAccion accion={borrarPartido.bind(null, p.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar partido contra ${p.rival}`}>
                    Borrar
                  </BotonAccion>
                  <button type="button" onClick={() => abrir(p)} className={estiloBoton("secundario", true)}>
                    <Pencil size={14} aria-hidden /> {p.fecha < hoy && !p.resultado ? "Cargar resultado" : "Editar"}
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );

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
          <Plus size={16} aria-hidden /> Nueva fecha
        </button>
      </div>

      <div className="flex flex-col gap-10">
        {lista(proximos, "Próximas fechas")}
        {jugados.length > 0 && lista(jugados, "Jugados")}
      </div>

      <FormularioDialogo
        titulo={actual ? "Editar fecha" : "Nueva fecha"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarPartido}
        id={actual?.id}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Selector
            etiqueta="Deporte"
            name="deporte"
            required
            opciones={DEPORTES}
            value={deporteForm}
            onChange={(e) => setDeporteForm(e.target.value as Partido["deporte"])}
          />
          <Campo etiqueta="Categoría" name="categoria" required list={listaCategorias} defaultValue={actual?.categoria} autoComplete="off" />
          <datalist id={listaCategorias}>
            {(categorias[deporteForm] ?? []).map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <Campo etiqueta="Fecha" name="fecha" type="date" required defaultValue={actual?.fecha} />
          <Campo etiqueta="Hora" name="hora" type="time" defaultValue={actual?.hora} />
        </div>
        <Campo etiqueta="Rival" name="rival" required defaultValue={actual?.rival} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Selector etiqueta="Condición" name="condicion" required opciones={["Local", "Visitante"]} defaultValue={actual?.condicion ?? "Local"} />
          <Campo etiqueta="Lugar" name="lugar" defaultValue={actual?.lugar} placeholder="VGB Rugby y Hockey Club" />
        </div>
        <Campo etiqueta="Resultado" name="resultado" defaultValue={actual?.resultado} placeholder="24 - 12" ayuda="Dejalo vacío hasta que se juegue." />
      </FormularioDialogo>
    </>
  );
}
