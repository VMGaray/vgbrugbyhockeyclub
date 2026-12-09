/**
 * Reglas de los avisos del portal. No guardan nada: las usa el repositorio
 * (y las usaría igual una base de datos real).
 */
import { situacionCuota, DIAS_AVISO, diasEntre, cuandoRelativo } from "./cuota";
import { sumarDias } from "./fechas";
import type { Aviso, DestinoAviso, SocioResumen, TipoAviso } from "./tipos";
import { fechaCorta } from "@/lib/formato";

/** Días antes del vencimiento del apto médico en que se avisa. */
export const DIAS_AVISO_APTO = 30;

/** Medianoche de Argentina del día dado, como fecha-hora ISO (sirve para ordenar). */
const inicioDelDia = (iso: string) => new Date(`${iso}T00:00:00-03:00`).toISOString();

/** ¿Este aviso le llega a este socio? */
export function llegaA(destino: DestinoAviso, socio: Pick<SocioResumen, "id" | "deporte">): boolean {
  if (destino.tipo === "todos") return true;
  if (destino.tipo === "deporte") return destino.deporte === socio.deporte;
  return destino.socioId === socio.id;
}

/**
 * Avisos que salen solos de los datos del socio (cuota y apto médico).
 * El id incluye la fecha de vencimiento: cuando el socio paga, el aviso desaparece,
 * y en el próximo vencimiento aparece uno nuevo (sin leer).
 */
export function avisosAutomaticos(socio: SocioResumen, hoy: string): Aviso[] {
  const avisos: Aviso[] = [];
  const destino: DestinoAviso = { tipo: "socio", socioId: socio.id, socioNombre: socio.nombre };

  const cuota = situacionCuota(socio.cuotaVenceEl, hoy);
  if (cuota.estado === "vencida") {
    avisos.push({
      id: `auto-cuota-vencida-${socio.cuotaVenceEl}`,
      tipo: "cuota",
      titulo: "Tu cuota está vencida",
      mensaje: `Venció el ${fechaCorta(socio.cuotaVenceEl)}. Regularizala para seguir jugando y usar el quincho.`,
      fecha: inicioDelDia(sumarDias(socio.cuotaVenceEl, 1)),
      destino,
      enlace: "/socio/cuota",
    });
  } else if (cuota.estado === "por_vencer") {
    avisos.push({
      id: `auto-cuota-por-vencer-${socio.cuotaVenceEl}`,
      tipo: "cuota",
      titulo: `Tu cuota vence ${cuandoRelativo(cuota.dias)}`,
      mensaje: `Vence el ${fechaCorta(socio.cuotaVenceEl)}. Si ya pagaste, informalo desde la sección Cuota.`,
      fecha: inicioDelDia(sumarDias(socio.cuotaVenceEl, -DIAS_AVISO)),
      destino,
      enlace: "/socio/cuota",
    });
  }

  if (socio.aptoMedicoVence) {
    const dias = diasEntre(hoy, socio.aptoMedicoVence);
    if (dias < 0) {
      avisos.push({
        id: `auto-apto-vencido-${socio.aptoMedicoVence}`,
        tipo: "apto",
        titulo: "Tu apto médico está vencido",
        mensaje: `Venció el ${fechaCorta(socio.aptoMedicoVence)}. Presentá uno nuevo en la secretaría antes de volver a entrenar.`,
        fecha: inicioDelDia(sumarDias(socio.aptoMedicoVence, 1)),
        destino,
        enlace: "/socio/perfil",
      });
    } else if (dias <= DIAS_AVISO_APTO) {
      avisos.push({
        id: `auto-apto-por-vencer-${socio.aptoMedicoVence}`,
        tipo: "apto",
        titulo: `Tu apto médico vence ${cuandoRelativo(dias)}`,
        mensaje: `Vence el ${fechaCorta(socio.aptoMedicoVence)}. Sacá turno con tiempo para renovarlo.`,
        fecha: inicioDelDia(sumarDias(socio.aptoMedicoVence, -DIAS_AVISO_APTO)),
        destino,
        enlace: "/socio/perfil",
      });
    }
  }

  return avisos;
}

/** Nombre de cada tipo para mostrar (filtros y lectores de pantalla). */
export const NOMBRE_TIPO_AVISO: Record<TipoAviso, string> = {
  comunicado: "Comunicado",
  cuota: "Cuota",
  pago: "Pago",
  quincho: "Quincho",
  tienda: "Tienda",
  mencion: "Mención",
  apto: "Apto médico",
};

/** "recién", "hace 5 min", "hace 3 h", "ayer", "hace 4 días" o la fecha. */
export function haceCuanto(fechaISO: string, ahora = Date.now()): string {
  const minutos = Math.floor((ahora - Date.parse(fechaISO)) / 60_000);
  if (minutos < 1) return "recién";
  if (minutos < 60) return `hace ${minutos} min`;
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `hace ${horas} h`;
  const dias = Math.floor(horas / 24);
  if (dias === 1) return "ayer";
  if (dias < 7) return `hace ${dias} días`;
  return fechaCorta(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Cordoba" }).format(new Date(fechaISO)));
}

/** Un enlace de aviso es seguro si es una ruta interna o un link https. */
export const enlaceValido = (enlace: string) =>
  (enlace.startsWith("/") && !enlace.startsWith("//") && !enlace.includes("\\")) || /^https:\/\/[^\s]+$/.test(enlace);
