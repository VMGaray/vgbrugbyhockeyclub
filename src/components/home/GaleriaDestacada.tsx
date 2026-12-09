import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Galeria from "@/components/galeria/Galeria";
import SectionHeader from "@/components/ui/SectionHeader";
import type { FotoGaleria } from "@/lib/datos/tipos";

/** Adelanto de la galería en la home: las fotos destacadas (se marcan en /admin/galeria). */
export default function GaleriaDestacada({ fotos }: { fotos: FotoGaleria[] }) {
  const destacadas = fotos.filter((f) => f.destacada).slice(0, 5);
  const muestra = destacadas.length >= 3 ? destacadas : fotos.slice(0, 5);
  if (muestra.length === 0) return null;

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="section-club">
      <div className="container-club">
        <SectionHeader
          id="galeria-titulo"
          eyebrow="Galería"
          titulo="La vida en el club"
          descripcion="Partidos, entrenamientos y todo lo que pasa alrededor de la cancha."
          accion={
            <Link
              href="/galeria"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold/50 hover:text-gold"
            >
              Ver todas las fotos
              <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </Link>
          }
        />
        <Galeria fotos={muestra} variante="bento" />
      </div>
    </section>
  );
}
