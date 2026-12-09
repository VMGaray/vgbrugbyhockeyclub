/**
 * Datos del sitio para SEO (buscadores) y para compartir en redes.
 * Usado por layout.tsx (metadata), sitemap.ts, robots.ts y manifest.ts.
 */

export const NOMBRE_SITIO = "VGB Rugby y Hockey Club";
export const NOMBRE_CORTO = "VGB Club";
export const DESCRIPCION_SITIO =
  "Club de rugby y hockey en Villa General Belgrano, Córdoba. Horarios de entrenamiento, fixture, novedades y portal de socios.";

/**
 * Dirección pública de la web (sin "/" final). Orden de prioridad:
 * 1. NEXT_PUBLIC_SITE_URL (cuando el club tenga dominio propio, cargarlo en .env / Vercel).
 * 2. La dirección de producción que Vercel asigna sola.
 * 3. localhost, para desarrollo.
 */
export const URL_SITIO = (() => {
  const propia = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (propia) return propia.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
})();

/**
 * Modo demo: la web se publica para mostrarla, con datos de ejemplo guardados en memoria.
 * Muestra un aviso en el login, el portal y el panel, y pide a los buscadores que no la indexen.
 * Se apaga cargando NEXT_PUBLIC_MODO_DEMO=false (cuando haya base de datos y datos reales).
 */
export const MODO_DEMO = process.env.NEXT_PUBLIC_MODO_DEMO?.trim().toLowerCase() !== "false";
