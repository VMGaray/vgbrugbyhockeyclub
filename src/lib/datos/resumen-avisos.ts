/** Lo que necesita la campanita: los últimos avisos y cuántos faltan leer. */
import { repo } from "./repositorio";
import type { AvisoSocio } from "./tipos";

/** Cuántos avisos muestra el panel de la campanita (el resto, en /socio/avisos). */
const EN_CAMPANITA = 6;

export type ResumenAvisos = { recientes: AvisoSocio[]; noLeidos: number };

export async function resumenAvisos(socioId: string): Promise<ResumenAvisos> {
  const avisos = await repo.listarAvisos(socioId);
  return { recientes: avisos.slice(0, EN_CAMPANITA), noLeidos: avisos.filter((a) => !a.leido).length };
}
