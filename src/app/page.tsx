import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import FondoClub from "@/components/FondoClub";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/home/Hero";
import IdentidadBento from "@/components/home/IdentidadBento";
import SponsorsMarquee from "@/components/SponsorsMarquee";
import Escudo from "@/components/Escudo";
import FotoConRespaldo from "@/components/FotoConRespaldo";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { Clock, MapPin, MessageCircle, Navigation, Users } from "lucide-react";
import {
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  MAPS_URL,
  UBICACION_TEXTO,
  WHATSAPP_TEXTO,
  WHATSAPP_URL,
  deportes,
} from "@/lib/club";

export const metadata: Metadata = {
  title: "VGB Rugby y Hockey Club",
  description: "Sitio institucional de VGB Rugby y Hockey Club",
};

/** Foto de cabecera de cada deporte (si no existe, FotoConRespaldo usa la aérea). */
const fotosDeporte: Record<string, string> = {
  Rugby: "/fotos/rugby.jpg",
  Hockey: "/fotos/hockey.jpg",
};

const tituloFooter = "mb-5 font-display text-xl tracking-wider text-gold uppercase";
const botonOscuro =
  "inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-gold/50 hover:text-gold active:scale-95";

export default function Home() {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    // overflow-x-clip: las sombras y efectos 3D no generan scroll lateral.
    <div className="relative isolate overflow-x-clip">
      <FondoClub />
      <Navbar />

      <main>
        <Hero />
        <SponsorsMarquee />
        <IdentidadBento />

        <section id="deportes" className="scroll-mt-24 px-4 py-16 md:px-12 md:py-24 lg:px-24">
          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">
              Categorías y horarios
            </p>
            <h2 className="mb-10 font-display text-3xl font-black text-white uppercase md:text-5xl">
              Nuestros deportes
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {deportes.map(({ nombre, descripcion, categorias }, i) => (
              <Reveal key={nombre} delay={i * 0.1} className="h-full">
                <article className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-surface transition-colors duration-300 hover:border-gold/30">
                  <div className="relative h-56 overflow-hidden md:h-64">
                    <FotoConRespaldo
                      src={fotosDeporte[nombre] ?? "/fotoclubaerea.jpg"}
                      alt={`Entrenamiento de ${nombre} en el club`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-surface via-surface/30 to-transparent"
                    />
                    <h3 className="absolute bottom-4 left-6 font-display text-4xl font-black text-white uppercase drop-shadow-lg">
                      {nombre}
                    </h3>
                  </div>

                  <div className="p-6 pt-2">
                    <p className="text-neutral-300">{descripcion}</p>
                    <ul className="mt-6 flex flex-col divide-y divide-white/10">
                      {categorias.map((c) => (
                        <li key={c.nombre} className="py-5 first:pt-0 last:pb-0">
                          <p className="flex flex-wrap items-center gap-2 text-lg font-bold text-white">
                            {c.nombre}
                            {c.edad && (
                              <span className="rounded-full border border-gold/30 bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold">
                                {c.edad}
                              </span>
                            )}
                          </p>
                          <ul className="mt-2 flex flex-col gap-1.5 text-sm text-neutral-300">
                            {c.horarios.map((h) => (
                              <li key={h.dias + h.hora} className="flex gap-2">
                                <Clock size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                                <span>
                                  <span className="font-semibold text-white">{h.dias}</span>, {h.hora}
                                  {h.lugar && (
                                    <span className="text-neutral-400">
                                      {" "}
                                      · <MapPin size={13} className="-mt-0.5 inline" aria-hidden /> {h.lugar}
                                    </span>
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                          {c.nota && <p className="mt-2 text-sm text-neutral-400">{c.nota}</p>}
                          {c.entrenadores && (
                            <p className="mt-2 flex gap-2 text-sm text-neutral-300">
                              <Users size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                              <span>
                                {c.entrenadores.length > 1 ? "Entrenadores" : "Entrenador"}:{" "}
                                <span className="font-semibold text-white">
                                  {c.entrenadores.join(" y ")}
                                </span>
                              </span>
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <FaqAccordion />
      </main>

      {/* pb extra en mobile: el botón flotante de WhatsApp no tapa la última línea */}
      <footer
        id="contacto"
        className="scroll-mt-24 border-t border-white/10 bg-black px-4 pt-16 pb-28 text-white md:px-12 md:pb-16 lg:px-24"
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="flex flex-col items-start gap-4">
            <Escudo size={88} className="size-20 md:size-22" />
            <p className="font-display text-2xl font-black tracking-wider uppercase">
              VGB Rugby y Hockey Club
            </p>
            <p className="max-w-xs text-sm text-neutral-400">
              Rugby y Hockey en el corazón del Valle de Calamuchita.
            </p>
          </div>

          <div>
            <h2 className={tituloFooter}>Contacto</h2>
            <ul className="flex flex-col items-start gap-4">
              <li className="flex items-center gap-3 text-neutral-300">
                <MapPin size={18} className="shrink-0 text-gold" aria-hidden />
                {UBICACION_TEXTO}
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-black transition-all hover:bg-gold-bright hover:shadow-[0_0_24px_-4px_var(--color-gold)] active:scale-95"
                >
                  <Navigation size={16} aria-hidden />
                  Cómo llegar (Google Maps)
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={botonOscuro}>
                  <MessageCircle size={18} className="shrink-0" aria-hidden />
                  <span>
                    {WHATSAPP_TEXTO}
                    <span className="sr-only"> (abre WhatsApp)</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={tituloFooter}>Redes</h2>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={botonOscuro}>
              <InstagramIcon size={18} className="shrink-0" />
              <span>
                {INSTAGRAM_USUARIO}
                <span className="sr-only"> en Instagram</span>
              </span>
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
