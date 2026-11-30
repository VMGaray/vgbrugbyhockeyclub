import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import FondoClub from "@/components/FondoClub";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/home/Hero";
import SponsorsMarquee from "@/components/SponsorsMarquee";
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

export default function Home() {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    // overflow-x-clip: los elementos que sobresalen del Hero no generan scroll lateral.
    <div className="relative isolate overflow-x-clip">
      <FondoClub />
      <Navbar />

      <main>
        <Hero />
        <SponsorsMarquee />

        <section
          id="deportes"
          className="scroll-mt-24 px-4 py-12 md:px-12 md:py-16 lg:px-24">
          <Reveal>
            <h2 className="mb-6 text-2xl font-bold md:text-3xl">
              Nuestros deportes
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {deportes.map(({ nombre, descripcion, categorias }, i) => (
              <Reveal key={nombre} delay={i * 0.1} className="h-full">
                <article className="h-full rounded-3xl bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold">{nombre}</h3>
                  <p className="mt-2 text-gray-500">{descripcion}</p>
                  <h4 className="mt-6 text-sm font-semibold text-yellow-600">
                    Categorías y horarios
                  </h4>
                  <ul className="mt-3 flex flex-col divide-y divide-gray-100">
                    {categorias.map((c) => (
                      <li key={c.nombre} className="py-4 first:pt-0 last:pb-0">
                        <p className="flex flex-wrap items-center gap-2 font-semibold">
                          {c.nombre}
                          {c.edad && (
                            <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-yellow-800">
                              {c.edad}
                            </span>
                          )}
                        </p>
                        <ul className="mt-2 flex flex-col gap-1.5 text-sm text-gray-700">
                          {c.horarios.map((h) => (
                            <li key={h.dias + h.hora} className="flex gap-2">
                              <Clock size={16} className="mt-0.5 shrink-0 text-gray-400" aria-hidden />
                              <span>
                                <span className="font-medium text-black">{h.dias}</span>, {h.hora}
                                {h.lugar && (
                                  <span className="text-gray-500">
                                    {" "}
                                    · <MapPin size={13} className="-mt-0.5 inline" aria-hidden /> {h.lugar}
                                  </span>
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                        {c.nota && <p className="mt-2 text-sm text-gray-500">{c.nota}</p>}
                        {c.entrenadores && (
                          <p className="mt-2 flex gap-2 text-sm text-gray-700">
                            <Users size={16} className="mt-0.5 shrink-0 text-gray-400" aria-hidden />
                            <span>
                              {c.entrenadores.length > 1 ? "Entrenadores" : "Entrenador"}:{" "}
                              <span className="font-medium text-black">
                                {c.entrenadores.join(" y ")}
                              </span>
                            </span>
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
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
        className="grid scroll-mt-24 grid-cols-1 gap-8 bg-black px-4 pt-12 pb-28 text-white md:grid-cols-2 md:px-12 md:pb-12 lg:px-24"
      >
        <div>
          <h2 className="mb-4 font-bold text-yellow-500">Contacto</h2>
          <ul className="flex flex-col gap-4">
            <li className="flex flex-col items-start gap-3">
              <span className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0" aria-hidden />
                {UBICACION_TEXTO}
              </span>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-[30px] inline-flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 text-sm font-semibold text-black transition-transform active:scale-95"
              >
                <Navigation size={16} aria-hidden />
                Cómo llegar (Google Maps)
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 underline-offset-4 hover:text-yellow-500 hover:underline"
              >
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
          <h2 className="mb-4 font-bold text-yellow-500">Redes</h2>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 underline-offset-4 hover:text-yellow-500 hover:underline"
              >
                <InstagramIcon size={18} className="shrink-0" />
                <span>
                  {INSTAGRAM_USUARIO}
                  <span className="sr-only"> en Instagram</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
