"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Home, MapPin, Plane } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Tabs from "@/components/ui/Tabs";
import Reveal from "@/components/Reveal";
import { FIXTURE_PROVISORIO, formatearFecha, type Partido } from "@/lib/club";

const DEPORTES = ["Rugby", "Hockey"] as const;

export default function Fixture({ fixture }: { fixture: Partido[] }) {
  const [deporte, setDeporte] = useState<Partido["deporte"]>("Rugby");
  // Solo lo que falta jugar: los resultados están en /rugby y /hockey.
  const partidos = fixture
    .filter((p) => p.deporte === deporte && !p.resultado)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));

  return (
    <section id="fixture" aria-labelledby="fixture-titulo" className="section-club">
      <div className="container-club">
        <SectionHeader
          id="fixture-titulo"
          eyebrow="Fixture"
          titulo="Próximas fechas"
          descripcion={
            FIXTURE_PROVISORIO
              ? "Calendario provisorio: las fechas y rivales se confirman cuando se publique el torneo."
              : "Seguí al club en cada fecha, de local y de visitante."
          }
        />

        <Tabs opciones={DEPORTES} valor={deporte} onChange={setDeporte} etiqueta="Elegir deporte">
          {(panelId, tabId) => (
            // role="tabpanel" va en un div: puesto en la <ol> le quita la semántica de lista.
            <div id={panelId} role="tabpanel" aria-labelledby={tabId}>
              <ol className="flex flex-col gap-3">
                {partidos.map((p, i) => {
                  const f = formatearFecha(p.fecha);
                  const local = p.condicion === "Local";
                  return (
                    <li key={p.fecha + p.categoria + p.rival}>
                      <Reveal delay={i * 0.05}>
                        <article className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 transition-colors hover:border-gold/40 md:gap-6 md:p-5">
                          <time
                            dateTime={p.fecha}
                            className="flex w-16 shrink-0 flex-col items-center rounded-2xl bg-surface-2 py-2 md:w-20"
                          >
                            <span className="font-display text-3xl leading-none font-black text-ink md:text-4xl">{f.dia}</span>
                            <span className="text-xs font-semibold tracking-wider text-gold uppercase">{f.mes}</span>
                          </time>
  
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold tracking-wider text-muted uppercase">{p.categoria}</p>
                            <p className="line-clamp-2 text-lg leading-snug font-bold text-ink md:text-xl">
                              VGB <span className="text-muted">vs</span> {p.rival}
                            </p>
                            <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                              <span className="sm:hidden">{p.condicion}</span>
                              {p.hora && (
                                <span className="flex items-center gap-1">
                                  <Clock size={14} aria-hidden /> {p.hora} hs
                                </span>
                              )}
                              {p.lugar && (
                                <span className="flex items-center gap-1">
                                  <MapPin size={14} aria-hidden /> {p.lugar}
                                </span>
                              )}
                            </p>
                          </div>
  
                          {p.resultado ? (
                            <span className="font-display text-2xl font-black text-gold">{p.resultado}</span>
                          ) : (
                            <span
                              className={`hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold sm:inline-flex ${
                                local ? "bg-gold/15 text-gold" : "bg-white/10 text-neutral-200"
                              }`}
                            >
                              {local ? <Home size={14} aria-hidden /> : <Plane size={14} aria-hidden />}
                              {p.condicion}
                            </span>
                          )}
                        </article>
                      </Reveal>
                    </li>
                  );
                })}
                {partidos.length === 0 && (
                  <li className="flex items-center gap-3 rounded-card border border-dashed border-line p-6 text-muted">
                    <CalendarDays aria-hidden /> Todavía no hay fechas cargadas para {deporte.toLowerCase()}.
                  </li>
                )}
              </ol>
              <Link
                href={`/${deporte.toLowerCase()}#resultados`}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold transition-colors hover:text-gold-bright"
              >
                Ver resultados de {deporte.toLowerCase()}
                <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </Tabs>
      </div>
    </section>
  );
}
