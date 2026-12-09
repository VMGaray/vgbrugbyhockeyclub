import type { MetadataRoute } from "next";
import { MODO_DEMO, URL_SITIO } from "@/lib/sitio";

/**
 * /robots.txt: los buscadores indexan la web pública, pero no el portal ni el panel.
 * En modo demo no se indexa nada, para que Google no muestre datos de ejemplo.
 */
export default function robots(): MetadataRoute.Robots {
  if (MODO_DEMO) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/socio", "/login"],
    },
    sitemap: `${URL_SITIO}/sitemap.xml`,
  };
}
