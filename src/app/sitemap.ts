import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/lib/sitio";

/**
 * /sitemap.xml: lista de páginas públicas para Google.
 * Cuando sumemos páginas nuevas se agregan acá.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: URL_SITIO,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${URL_SITIO}/fotos/hero-club.jpg`],
    },
    {
      url: `${URL_SITIO}/rugby`,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${URL_SITIO}/fotos/galeria/rugby-line.jpg`],
    },
    {
      url: `${URL_SITIO}/hockey`,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${URL_SITIO}/fotos/galeria/hockey-conduccion.jpg`],
    },
    {
      url: `${URL_SITIO}/galeria`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];
}
