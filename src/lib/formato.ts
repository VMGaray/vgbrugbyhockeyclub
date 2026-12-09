/** Formatos de números y fechas para mostrar en pantalla. */
import { formatearFecha } from "@/lib/club";

const pesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
export const formatearPesos = (n: number) => pesos.format(n);

/** "2026-12-08" → "8 dic 2026". */
export const fechaCorta = (iso: string) => formatearFecha(iso).corta;
