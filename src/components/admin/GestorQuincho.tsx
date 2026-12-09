"use client";

import { useState } from "react";
import { Check, Plus, Trash2, Users, X } from "lucide-react";
import type { EstadoReserva, ReservaQuincho } from "@/lib/datos/tipos";
import { formatearFecha } from "@/lib/club";
import { borrarReserva, cambiarEstadoReserva, crearReserva } from "@/app/admin/acciones";
import { BotonAccion, estiloBoton } from "./Botones";
import { Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

const tonoEstado = { pendiente: "alerta", confirmada: "ok", rechazada: "peligro" } as const;
const textoEstado: Record<EstadoReserva, string> = { pendiente: "Pendiente", confirmada: "Confirmada", rechazada: "Rechazada" };

type Props = {
  reservas: ReservaQuincho[];
  socios: { id: string; nombre: string }[];
  hoy: string;
};

export default function GestorQuincho({ reservas, socios, hoy }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [verPasadas, setVerPasadas] = useState(false);

  const proximas = reservas.filter((r) => r.fecha >= hoy);
  const pasadas = reservas.filter((r) => r.fecha < hoy).reverse();
  const lista = verPasadas ? pasadas : proximas;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Qué reservas ver" className="inline-flex rounded-full border border-line bg-surface p-1">
          {[
            { valor: false, texto: `Próximas (${proximas.length})` },
            { valor: true, texto: `Pasadas (${pasadas.length})` },
          ].map(({ valor, texto }) => (
            <button
              key={texto}
              type="button"
              role="radio"
              aria-checked={verPasadas === valor}
              onClick={() => setVerPasadas(valor)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${verPasadas === valor ? "bg-gold text-black" : "text-muted hover:text-ink"}`}
            >
              {texto}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setAbierto(true)} className={estiloBoton("primario")}>
          <Plus size={16} aria-hidden /> Nueva reserva
        </button>
      </div>

      {lista.length === 0 ? (
        <Vacio>{verPasadas ? "No hay reservas pasadas." : "No hay reservas próximas."}</Vacio>
      ) : (
        <ul className="flex flex-col gap-3">
          {lista.map((r) => {
            const f = formatearFecha(r.fecha);
            return (
              <li
                key={r.id}
                className={`flex flex-wrap items-center gap-4 rounded-card border bg-surface p-4 md:flex-nowrap ${
                  r.estado === "pendiente" ? "border-gold/30" : "border-line"
                } ${r.estado === "rechazada" ? "opacity-60" : ""}`}
              >
                <time dateTime={r.fecha} className="flex w-16 shrink-0 flex-col items-center rounded-2xl bg-surface-2 py-2">
                  <span className="font-display text-3xl leading-none font-black text-ink">{f.dia}</span>
                  <span className="text-xs font-semibold tracking-wider text-gold uppercase">{f.mes}</span>
                </time>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-ink">{r.socioNombre}</p>
                  <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted">
                    <span>{r.turno}</span>
                    <span className="flex items-center gap-1">
                      <Users size={14} aria-hidden /> {r.personas}
                    </span>
                    {r.motivo && <span className="truncate">{r.motivo}</span>}
                  </p>
                </div>
                <Insignia tono={tonoEstado[r.estado]}>{textoEstado[r.estado]}</Insignia>
                <div className="ml-auto flex flex-wrap justify-end gap-2">
                  {r.estado !== "rechazada" && !verPasadas && (
                    <BotonAccion accion={cambiarEstadoReserva.bind(null, r.id, "rechazada")} icono={<X aria-hidden />} variante="fantasma" chico confirmar="¿Rechazar?">
                      Rechazar
                    </BotonAccion>
                  )}
                  {r.estado !== "confirmada" && !verPasadas && (
                    <BotonAccion accion={cambiarEstadoReserva.bind(null, r.id, "confirmada")} icono={<Check aria-hidden />} variante="primario" chico>
                      Confirmar
                    </BotonAccion>
                  )}
                  <BotonAccion accion={borrarReserva.bind(null, r.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar reserva de ${r.socioNombre}`}>
                    <span className="sr-only">Borrar</span>
                  </BotonAccion>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <FormularioDialogo titulo="Nueva reserva" abierto={abierto} onCerrar={() => setAbierto(false)} accion={crearReserva} textoGuardar="Crear reserva">
        <Selector etiqueta="Socio" name="socioId" required opciones={socios.map((s) => ({ valor: s.id, texto: s.nombre }))} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Campo etiqueta="Fecha" name="fecha" type="date" required min={hoy} defaultValue={hoy} />
          <Selector etiqueta="Turno" name="turno" required opciones={["Mediodía", "Noche"]} />
          <Campo etiqueta="Personas" name="personas" type="number" required min={1} max={200} defaultValue={20} />
        </div>
        <Campo etiqueta="Motivo (opcional)" name="motivo" placeholder="Cumpleaños, tercer tiempo…" />
      </FormularioDialogo>
    </>
  );
}
