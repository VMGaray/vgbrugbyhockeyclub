import { Compass, Flag, HeartHandshake, Shield, Trophy, Users, Utensils, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { MISION, VISION, valores, type Deporte } from "@/lib/club";

const iconosValores: LucideIcon[] = [Shield, Flag, Users, Utensils];

function armarCifras(deportes: Deporte[]) {
  const totalCategorias = deportes.reduce((n, d) => n + d.categorias.length, 0);
  const totalEntrenamientos = deportes
    .flatMap((d) => d.categorias.flatMap((c) => c.horarios))
    .reduce((n, h) => n + h.dias.split(/,| y /).length, 0);
  return [
  { valor: String(deportes.length), etiqueta: "Deportes" },
  { valor: String(totalCategorias), etiqueta: "Categorías" },
  { valor: String(totalEntrenamientos), etiqueta: "Entrenamientos por semana" },
    { valor: "4+", etiqueta: "Edad para empezar" },
  ];
}

export default function ElClub({ deportes }: { deportes: Deporte[] }) {
  const cifras = armarCifras(deportes);
  return (
    <section id="club" aria-labelledby="club-titulo" className="section-club">
      <div className="container-club">
        <SectionHeader
          id="club-titulo"
          eyebrow="El club"
          titulo={
            <>
              Más que un deporte,
              <br />
              <span className="text-gold">una familia</span>
            </>
          }
        />

        {/* Cifras */}
        <Reveal>
          <dl className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-4">
            {cifras.map(({ valor, etiqueta }) => (
              <div key={etiqueta} className="flex flex-col-reverse gap-1 bg-surface p-5 md:p-7">
                <dt className="text-sm text-muted">{etiqueta}</dt>
                <dd className="font-display text-5xl font-black text-ink md:text-6xl">{valor}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Misión y visión */}
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { titulo: "Misión", texto: MISION, Icono: Trophy },
            { titulo: "Visión", texto: VISION, Icono: Compass },
          ].map(({ titulo, texto, Icono }, i) => (
            <Reveal key={titulo} delay={i * 0.1} className="h-full">
              <article className="relative h-full overflow-hidden rounded-card border border-line bg-surface p-6 md:p-8">
                <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-gold/10 blur-3xl" />
                <Icono size={28} className="mb-4 text-gold" aria-hidden />
                <h3 className="font-display text-3xl font-black text-ink uppercase">{titulo}</h3>
                <p className="mt-3 text-lg leading-relaxed text-neutral-300">{texto}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Valores */}
        <h3 className="mt-14 mb-6 flex items-center gap-3 font-display text-2xl font-black text-ink uppercase">
          <HeartHandshake size={24} className="text-crimson" aria-hidden />
          Nuestros valores
        </h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {valores.map(({ titulo, texto }, i) => {
            const Icono = iconosValores[i % iconosValores.length];
            return (
              <li key={titulo} className="h-full">
                <Reveal delay={i * 0.08} className="group h-full rounded-card border border-line bg-surface p-6 transition-colors hover:border-gold/40">
                  <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-black">
                    <Icono size={22} aria-hidden />
                  </span>
                  <p className="text-lg font-bold text-ink">{titulo}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{texto}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
