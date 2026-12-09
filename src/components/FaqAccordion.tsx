"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  MAPS_URL,
  UBICACION_TEXTO,
  WHATSAPP_URL,
  type Deporte,
} from "@/lib/club";

type Pregunta = { pregunta: string; respuesta: ReactNode };

const enlace =
  "font-semibold text-gold underline decoration-gold/40 decoration-2 underline-offset-4 transition-colors hover:text-gold-bright hover:decoration-gold-bright";

/** Horarios generados desde los mismos datos que las tarjetas de "Nuestros deportes". */
function HorariosReales({ deportes }: { deportes: Deporte[] }) {
  return (
    <div className="flex flex-col gap-4">
      {deportes.map((d) => (
        <div key={d.nombre}>
          <p className="font-semibold text-white">{d.nombre}</p>
          <ul className="mt-1 flex list-disc flex-col gap-1 pl-5">
            {d.categorias.map((c) => (
              <li key={c.nombre}>
                <span className="font-medium text-white">
                  {c.nombre}
                  {c.edad && ` (${c.edad})`}:
                </span>{" "}
                {c.horarios
                  .map(
                    (h, i) =>
                      // A mitad de la oración, el día va en minúscula ("… y sábados de …").
                      `${i > 0 ? h.dias.toLowerCase() : h.dias} de ${h.hora}${h.lugar ? ` (${h.lugar})` : ""}`,
                  )
                  .join(" y ")}
                .
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Las preguntas dependen de los horarios cargados en el panel admin. */
const armarPreguntas = (deportes: Deporte[]): Pregunta[] => [
  {
    pregunta: "¿Cómo me asocio al club?",
    respuesta: (
      <>
        Escribinos por{" "}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={enlace}>
          WhatsApp
        </a>{" "}
        o acercate en horario de entrenamiento y te contamos todo lo necesario para sumarte.
      </>
    ),
  },
  {
    pregunta: "¿Qué edades y categorías hay en Rugby y Hockey?",
    respuesta: (
      <>
        <strong className="text-white">Rugby:</strong> arrancamos con <strong className="text-white">Rugby Tag desde los 4 años</strong> (de 4 a 8 años) y seguimos con Infantiles, Juveniles y Superior.{" "}
        <strong className="text-white">Hockey:</strong> entrenan Séptima, Sexta y Primera. Consultanos qué categoría te corresponde.
      </>
    ),
  },
  {
    pregunta: "¿Qué días y horarios se entrena?",
    respuesta: <HorariosReales deportes={deportes} />,
  },
  {
    pregunta: "¿Dónde queda la cancha?",
    respuesta: (
      <>
        La cancha del VGB Rugby y Hockey Club está en {UBICACION_TEXTO}:{" "}
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={enlace}>
          Cómo llegar (Google Maps)
        </a>
        . Los miércoles, Rugby Tag entrena en el Colegio Alemán.
      </>
    ),
  },
  {
    pregunta: "¿Necesito experiencia previa para empezar?",
    respuesta:
      "No. Recibimos a chicos, chicas y adultos sin experiencia: los entrenadores acompañan a cada uno según su nivel. Consultanos por WhatsApp qué necesitás para tu primer entrenamiento.",
  },
];

function Item({
  pregunta,
  respuesta,
  abierto,
  onToggle,
}: Pregunta & { abierto: boolean; onToggle: () => void }) {
  const id = useId();
  const reducirMovimiento = useReducedMotion();

  return (
    <div
      className={`rounded-3xl border bg-surface transition-colors duration-300 ${
        abierto ? "border-gold/30" : "border-white/10 hover:border-white/20"
      }`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-boton`}
          aria-expanded={abierto}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left font-semibold text-white md:text-lg"
        >
          {pregunta}
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              abierto ? "bg-gold text-black" : "bg-white/10 text-neutral-300"
            }`}
          >
            <Plus
              size={18}
              aria-hidden
              className={`transition-transform duration-300 motion-reduce:transition-none ${
                abierto ? "rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {abierto && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-boton`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reducirMovimiento ? 0 : 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-neutral-300">{respuesta}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqAccordion({ deportes }: { deportes: Deporte[] }) {
  const preguntas = armarPreguntas(deportes);
  const [abierta, setAbierta] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="section-club"
    >
      <div className="container-club grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            <span aria-hidden className="h-px w-8 bg-gold" />
            FAQ
          </p>
          <h2
            id="faq-titulo"
            className="font-display text-4xl leading-none font-black text-ink uppercase md:text-5xl"
          >
            Preguntas frecuentes
          </h2>
          <p className="mt-4 max-w-sm text-neutral-300">
            ¿No encontrás lo que buscás? Escribinos por{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={enlace}>
              WhatsApp
            </a>
            .
          </p>
        </Reveal>
        <div className="flex flex-col gap-3">
          {preguntas.map((p, i) => (
            <Reveal key={p.pregunta} delay={i * 0.06}>
              <Item
                {...p}
                abierto={abierta === i}
                onToggle={() => setAbierta(abierta === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
