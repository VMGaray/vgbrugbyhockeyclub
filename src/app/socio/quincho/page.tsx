import type { Metadata } from "next";
import { Suspense } from "react";
import { Users, X } from "lucide-react";
import { TituloPortal, TituloSeccion } from "@/components/socio/Bloques";
import CalendarioQuincho from "@/components/socio/CalendarioQuincho";
import { BotonAccion } from "@/components/admin/Botones";
import { Esqueleto, Insignia, Vacio } from "@/components/admin/Encabezado";
import { cancelarReserva } from "@/app/socio/acciones";
import { exigirSocioPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO, sumarDias } from "@/lib/datos/fechas";
import { DIAS_MAXIMOS_RESERVA, calcularOcupacion } from "@/lib/datos/quincho";
import { formatearFecha } from "@/lib/club";

export const metadata: Metadata = { title: "Reservar el quincho" };

export default function QuinchoPage() {
  return (
    <>
      <TituloPortal
        eyebrow="Reservas"
        titulo="Quincho del club"
        descripcion="Elegí día y turno, y mandá el pedido. La comisión lo confirma; el calendario muestra lo mismo que ve la comisión."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

const tono = { pendiente: "alerta", confirmada: "ok", rechazada: "peligro" } as const;
const texto = { pendiente: "Pendiente", confirmada: "Confirmada", rechazada: "Rechazada" } as const;

async function Contenido() {
  const sesion = await exigirSocioPagina();
  const hoy = hoyISO();
  // Todas las reservas sirven para la ocupación; al navegador solo llega el estado de cada turno.
  const todas = await repo.listarReservas();
  const ocupacion = calcularOcupacion(
    todas.filter((r) => r.fecha > hoy),
    sesion.id,
  );
  const mias = todas.filter((r) => r.socioId === sesion.id);
  const proximas = mias.filter((r) => r.fecha >= hoy);
  const pasadas = mias
    .filter((r) => r.fecha < hoy)
    .reverse()
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-12">
      <CalendarioQuincho ocupacion={ocupacion} hoy={hoy} maximo={sumarDias(hoy, DIAS_MAXIMOS_RESERVA)} />

      <section aria-labelledby="mis-reservas">
        <TituloSeccion id="mis-reservas">Mis reservas</TituloSeccion>
        {proximas.length === 0 ? (
          <Vacio>No tenés reservas próximas.</Vacio>
        ) : (
          <ul className="flex flex-col gap-3">
            {proximas.map((r) => {
              const f = formatearFecha(r.fecha);
              return (
                <li
                  key={r.id}
                  className={`flex flex-wrap items-center gap-4 rounded-card border bg-surface p-4 sm:flex-nowrap ${
                    r.estado === "confirmada" ? "border-emerald-400/30" : "border-line"
                  } ${r.estado === "rechazada" ? "opacity-60" : ""}`}
                >
                  <time dateTime={r.fecha} className="flex w-16 shrink-0 flex-col items-center rounded-2xl bg-surface-2 py-2">
                    <span className="font-display text-3xl leading-none font-black text-ink">{f.dia}</span>
                    <span className="text-xs font-semibold tracking-wider text-gold uppercase">{f.mes}</span>
                  </time>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-ink">{r.turno}</p>
                    <p className="flex flex-wrap items-center gap-x-3 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <Users size={14} aria-hidden /> {r.personas} personas
                      </span>
                      {r.motivo && <span className="truncate">{r.motivo}</span>}
                    </p>
                  </div>
                  <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
                    <Insignia tono={tono[r.estado]}>{texto[r.estado]}</Insignia>
                    {r.fecha > hoy && r.estado !== "rechazada" && (
                      <BotonAccion
                        accion={cancelarReserva.bind(null, r.id)}
                        icono={<X aria-hidden />}
                        variante="fantasma"
                        chico
                        confirmar="¿Cancelar reserva?"
                      >
                        Cancelar
                      </BotonAccion>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        {pasadas.length > 0 && (
          <details className="group mt-4">
            <summary className="cursor-pointer text-sm font-semibold text-muted hover:text-ink">
              Ver reservas pasadas ({pasadas.length})
            </summary>
            <ul className="mt-3 divide-y divide-line rounded-card border border-line bg-surface/60 text-sm">
              {pasadas.map((r) => (
                <li key={r.id} className="flex justify-between gap-3 p-3 text-muted">
                  <span>
                    {formatearFecha(r.fecha).corta} · {r.turno}
                  </span>
                  <span>{r.personas} personas</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>
    </div>
  );
}
