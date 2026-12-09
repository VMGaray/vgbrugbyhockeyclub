/**
 * Lecturas para la web pública. Se cachean (la home se sirve prerenderizada y rápida)
 * y el panel admin invalida cada etiqueta con `updateTag` cuando guarda un cambio.
 */
import { cacheTag } from "next/cache";
import { repo } from "./repositorio";

export const ETIQUETAS = {
  novedades: "novedades",
  fixture: "fixture",
  deportes: "deportes",
  sponsors: "sponsors",
  fotos: "fotos",
  plantel: "plantel",
} as const;

export async function novedadesPublicas() {
  "use cache";
  cacheTag(ETIQUETAS.novedades);
  return repo.listarNovedades();
}

export async function fixturePublico() {
  "use cache";
  cacheTag(ETIQUETAS.fixture);
  return repo.listarFixture();
}

export async function deportesPublicos() {
  "use cache";
  cacheTag(ETIQUETAS.deportes);
  return repo.listarDeportes();
}

export async function sponsorsPublicos() {
  "use cache";
  cacheTag(ETIQUETAS.sponsors);
  return repo.listarSponsors();
}

export async function fotosPublicas() {
  "use cache";
  cacheTag(ETIQUETAS.fotos);
  return repo.listarFotos();
}

export async function plantelPublico(deporte: "Rugby" | "Hockey") {
  "use cache";
  cacheTag(ETIQUETAS.plantel);
  return repo.listarPlantel(deporte);
}
