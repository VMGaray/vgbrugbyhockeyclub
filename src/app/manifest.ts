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
    // PENDIENTE: con un escudo en alta resolución (512 px) sumar íconos de 192 y 512 px.
    icons: [
      { src: "/icon.png", sizes: "150x150", type: "image/png" },
      { src: "/apple-icon.png", sizes: "150x150", type: "image/png" },
    ],
  };
}
