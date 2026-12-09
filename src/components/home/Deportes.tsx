import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import FotoConRespaldo from "@/components/FotoConRespaldo";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Deporte } from "@/lib/club";

/** Foto de cabecera de cada deporte (si no existe, FotoConRespaldo usa la aérea). */
const fotosDeporte: Record<string, string> = {
  Rugby: "/fotos/rugby.jpg",
  Hockey: "/fotos/hockey.jpg",
};

export default function Deportes({ deportes }: { deportes: Deporte[] }) {
  return (
    <section id="deportes" aria-labelledby="deportes-titulo" className="section-club">
      <div className="container-club">
        <SectionHeader
          id="deportes-titulo"
          eyebrow="Deportes"
          titulo="Elegí tu deporte"
          descripcion="Divisiones para todas las edades, desde los 4 años hasta plantel superior."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {deportes.map(({ nombre, descripcion, categorias }, i) => (
            <Reveal key={nombre} delay={i * 0.1} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors duration-300 hover:border-gold/30">
                <div className="relative h-56 overflow-hidden md:h-72">
                  <FotoConRespaldo
                    src={fotosDeporte[nombre] ?? "/fotoclubaerea.jpg"}
                    alt={`Entrenamiento de ${nombre} en el club`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-surface via-surface/30 to-transparent" />
                  <h3 className="absolute bottom-4 left-6 font-display text-5xl font-black text-white uppercase drop-shadow-lg md:text-6xl">
                    {nombre}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-6 pt-2">
                  <p className="text-neutral-300">{descripcion}</p>
                  <ul className="mt-6 flex flex-col divide-y divide-line">
                    {categorias.map((c) => (
                      <li key={c.nombre} className="py-4 first:pt-0 last:pb-0">
                        <p className="flex flex-wrap items-center gap-2 font-bold text-ink">
                          {c.nombre}
                          {c.edad && (
                            <span className="rounded-full border border-gold/30 bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold">
                              {c.edad}
                            </span>
                          )}
                        </p>
                        {c.entrenadores && (
                          <p className="mt-1 flex gap-2 text-sm text-muted">
                            <Users size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                            <span>
                              {c.entrenadores.length > 1 ? "Entrenadores" : "Entrenador"}:{" "}
                              <span className="font-semibold text-neutral-200">{c.entrenadores.join(" y ")}</span>
                            </span>
                          </p>
                        )}
                        {c.nota && <p className="mt-1 text-sm text-muted">{c.nota}</p>}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                  <Link
                    href={`/${nombre.toLowerCase()}`}
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-black transition-all hover:bg-gold-bright hover:shadow-glow-gold"
                  >
                    Todo sobre {nombre.toLowerCase()}
                    <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
