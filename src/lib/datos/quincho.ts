/**
 * Disponibilidad del quincho. Se calcula a partir de las mismas reservas que
 * gestiona el admin en /admin/quincho, así socio y comisión ven lo mismo.
 * El socio solo recibe el estado de cada turno, nunca quién reservó.
 */
import type { ReservaQuincho, TurnoQuincho } from "./tipos";

export const TURNOS: TurnoQuincho[] = ["Mediodía", "Noche"];

/** Hasta cuántos días adelante se puede pedir. */
export const DIAS_MAXIMOS_RESERVA = 120;
export const PERSONAS_MAXIMAS = 120;

/**
 * - libre: se puede pedir.
 * - consultado: hay un pedido pendiente de otro socio (se puede pedir igual; decide la comisión).
 * - ocupado: ya hay una reserva confirmada.
 * - mia: el turno lo pidió (o lo tiene confirmado) este socio.
 */
export type EstadoTurno = "libre" | "consultado" | "ocupado" | "mia";

export type Ocupacion = Record<string, Partial<Record<TurnoQuincho, EstadoTurno>>>;

// "ocupado" gana a "mia": si otro ya tiene el turno confirmado, el pedido propio no va a prosperar.
const prioridad: Record<EstadoTurno, number> = { libre: 0, consultado: 1, mia: 2, ocupado: 3 };

export function calcularOcupacion(reservas: ReservaQuincho[], socioId: string): Ocupacion {
  const ocupacion: Ocupacion = {};
  for (const r of reservas) {
    if (r.estado === "rechazada") continue;
    const estado: EstadoTurno = r.socioId === socioId ? "mia" : r.estado === "confirmada" ? "ocupado" : "consultado";
    const dia = (ocupacion[r.fecha] ??= {});
    const previo = dia[r.turno] ?? "libre";
    if (prioridad[estado] > prioridad[previo]) dia[r.turno] = estado;
  }
  return ocupacion;
}
