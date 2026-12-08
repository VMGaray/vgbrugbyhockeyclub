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
import Ubicacion from "@/components/home/Ubicacion";
import CtaAsociate from "@/components/home/CtaAsociate";
import SponsorsMarquee from "@/components/SponsorsMarquee";

export const metadata: Metadata = {
  title: "VGB Rugby y Hockey Club",
  description:
    "Club de rugby y hockey en Villa General Belgrano, Córdoba. Horarios, fixture, novedades y portal de socios.",
};

export default function Home() {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    // overflow-x-clip: las sombras y efectos 3D no generan scroll lateral.
    <div className="relative isolate overflow-x-clip">
      <FondoClub />
      <Navbar />

      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <SponsorsMarquee />
        <ElClub />
        <IdentidadBento />
        <Deportes />
        <AgendaSemanal />
        <Fixture />
        <Novedades />
        <Ubicacion />
        <CtaAsociate />
        <FaqAccordion />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
