import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FondoClub from "@/components/FondoClub";
import FaqAccordion from "@/components/FaqAccordion";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/home/Hero";
import IdentidadBento from "@/components/home/IdentidadBento";
import ElClub from "@/components/home/ElClub";
import Deportes from "@/components/home/Deportes";
import AgendaSemanal from "@/components/home/AgendaSemanal";
import Fixture from "@/components/home/Fixture";
import Novedades from "@/components/home/Novedades";
import GaleriaDestacada from "@/components/home/GaleriaDestacada";
import Ubicacion from "@/components/home/Ubicacion";
import CtaAsociate from "@/components/home/CtaAsociate";
import SponsorsMarquee from "@/components/SponsorsMarquee";
import { COORDENADAS, INSTAGRAM_URL } from "@/lib/club";
import { DESCRIPCION_SITIO, NOMBRE_SITIO, URL_SITIO } from "@/lib/sitio";
import { deportesPublicos, fixturePublico, fotosPublicas, novedadesPublicas, sponsorsPublicos } from "@/lib/datos/publico";

// Título, descripción e imagen para compartir vienen de layout.tsx; acá solo la URL canónica.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Datos estructurados (JSON-LD): le dicen a Google que esto es un club deportivo,
 * dónde queda y cuál es su Instagram. Ayuda a aparecer mejor en búsquedas y en Maps.
 */
const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: NOMBRE_SITIO,
  alternateName: "VGBRHC",
  description: DESCRIPCION_SITIO,
  url: URL_SITIO,
  logo: `${URL_SITIO}/icono-512.png`,
  image: `${URL_SITIO}/fotos/hero-club.jpg`,
  sport: ["Rugby", "Hockey sobre césped"],
  sameAs: [INSTAGRAM_URL],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Villa General Belgrano",
    addressRegion: "Córdoba",
    addressCountry: "AR",
  },
  location: {
    "@type": "Place",
    name: "Predio del club",
    geo: { "@type": "GeoCoordinates", latitude: COORDENADAS.lat, longitude: COORDENADAS.lng },
  },
};

export default async function Home() {
  // Lecturas cacheadas: el panel admin las invalida al guardar (ver src/lib/datos/publico.ts).
  const [deportes, fixture, novedades, sponsors, fotos] = await Promise.all([
    deportesPublicos(),
    fixturePublico(),
    novedadesPublicas(),
    sponsorsPublicos(),
    fotosPublicas(),
  ]);

  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    // overflow-x-clip: las sombras y efectos 3D no generan scroll lateral.
    <div className="relative isolate overflow-x-clip">
      <script
        type="application/ld+json"
        // "<" escapado: así ningún texto puede cerrar el <script> antes de tiempo (recomendado por Next).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados).replace(/</g, "\\u003c") }}
      />
      <FondoClub />
      <Navbar />

      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <SponsorsMarquee sponsors={sponsors} />
        <ElClub deportes={deportes} />
        <IdentidadBento />
        <Deportes deportes={deportes} />
        <AgendaSemanal deportes={deportes} />
        <Fixture fixture={fixture} />
        <Novedades novedades={novedades} />
        <GaleriaDestacada fotos={fotos} />
        <Ubicacion />
        <CtaAsociate />
        <FaqAccordion deportes={deportes} />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
