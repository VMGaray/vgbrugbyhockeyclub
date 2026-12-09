import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/lib/sitio";

/** /robots.txt: los buscadores indexan la web pública, pero no el portal ni el panel. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/socio", "/login"],
    },
    sitemap: `${URL_SITIO}/sitemap.xml`,
  };
}
