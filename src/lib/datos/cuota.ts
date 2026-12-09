/** Cálculos de la cuota que comparten el portal del socio y el panel. */
import { CUOTA_MENSUAL } from "@/lib/club";

/** Días de aviso antes del vencimiento. */
export const DIAS_AVISO = 10;

export type SituacionCuota = {
  estado: "al_dia" | "por_vencer" | "vencida";
  /** Días hasta el vencimiento (negativo si ya venció). */
  dias: number;
  /** Meses que debe (0 si está al día). */
  mesesAdeudados: number;
  deuda: number;
};

export function diasEntre(desde: string, hasta: string) {
  return Math.round((Date.parse(hasta) - Date.parse(desde)) / 86_400_000);
}

export function situacionCuota(venceEl: string, hoy: string): SituacionCuota {
  const dias = diasEntre(hoy, venceEl);
  // Se adeuda el mes en curso desde el día siguiente al vencimiento.
  const mesesAdeudados = dias < 0 ? Math.ceil(-dias / 30) : 0;
  return {
    estado: dias < 0 ? "vencida" : dias <= DIAS_AVISO ? "por_vencer" : "al_dia",
    dias,
    mesesAdeudados,
    deuda: mesesAdeudados * CUOTA_MENSUAL,
  };
}

/** "hoy", "mañana", "en 5 días", "hace 3 días". */
export function cuandoRelativo(dias: number) {
  if (dias === 0) return "hoy";
  if (dias === 1) return "mañana";
  if (dias === -1) return "ayer";
  return dias > 0 ? `en ${dias} días` : `hace ${-dias} días`;
}
