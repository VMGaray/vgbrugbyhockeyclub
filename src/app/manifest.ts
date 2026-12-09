import type { MetadataRoute } from "next";
import { DESCRIPCION_SITIO, NOMBRE_CORTO, NOMBRE_SITIO } from "@/lib/sitio";

/**
 * /manifest.webmanifest: permite "Agregar a pantalla de inicio" en el celular
 * y que la web se abra como una app (sin la barra del navegador).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: NOMBRE_SITIO,
    short_name: NOMBRE_CORTO,
    description: DESCRIPCION_SITIO,
    lang: "es-AR",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    // Generados desde el escudo vectorial (public/escudo.svg).
    icons: [
      { src: "/icono-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icono-512.png", sizes: "512x512", type: "image/png" },
      // "maskable": con margen extra, para que Android pueda recortarlo en círculo sin cortar el escudo.
      { src: "/icono-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
