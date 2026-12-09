import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/lib/sitio";

/**
 * /sitemap.xml: lista de páginas públicas para Google.
 * Cuando sumemos páginas nuevas (p. ej. /rugby, /hockey, /galeria) se agregan acá.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: URL_SITIO,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${URL_SITIO}/fotos/hero-club.jpg`],
    },
  ];
}
