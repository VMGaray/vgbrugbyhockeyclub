import type { Metadata } from "next";
import Galeria from "@/components/galeria/Galeria";
import PaginaInterna, { Migas } from "@/components/layout/PaginaInterna";
import { fotosPublicas } from "@/lib/datos/publico";

export const metadata: Metadata = {
  title: "Galería de fotos",
  description: "Fotos de los partidos, entrenamientos y eventos de rugby y hockey del VGB Rugby y Hockey Club.",
  alternates: { canonical: "/galeria" },
};

export default async function GaleriaPage() {
  // Lectura cacheada: /admin/galeria la invalida al guardar.
  const fotos = await fotosPublicas();

  return (
    <PaginaInterna ruta="/galeria">
      <div className="container-club pb-20">
        <Migas actual="Galería" />
        <header className="mb-10 max-w-2xl">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            <span aria-hidden className="h-px w-8 bg-gold" />
            Galería
          </p>
          <h1 className="font-display text-5xl leading-none font-black text-ink uppercase md:text-7xl">La vida en el club</h1>
          <p className="mt-4 text-lg text-muted">
            Partidos, entrenamientos y presentaciones. Tocá una foto para verla grande.
          </p>
        </header>
        {fotos.length === 0 ? (
          <p className="rounded-card border border-dashed border-line p-8 text-center text-muted">Pronto vamos a subir fotos.</p>
        ) : (
          <Galeria fotos={fotos} filtros />
        )}
      </div>
    </PaginaInterna>
  );
}
