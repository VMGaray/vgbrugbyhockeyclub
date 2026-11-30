"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "motion/react";
import PaloHockey from "@/components/home/PaloHockey";
import PelotaRugby from "@/components/home/PelotaRugby";

type FlotanteProps = {
  /** Capa externa: parallax de scroll (useTransform). */
  parallax?: MotionStyle;
  /** Capa interna: flotación continua. */
  duracion: number;
  amplitud: number;
  angulo: number;
  desfase?: number;
  origen?: string;
  quieto: boolean;
  children: ReactNode;
};

/**
 * Dos capas para que el parallax del scroll y la flotación en bucle
 * no se pisen (ambas animan `y` y `rotate`).
 */
function Flotante({
  parallax,
  duracion,
  amplitud,
  angulo,
  desfase = 0,
  origen = "50% 50%",
  quieto,
  children,
}: FlotanteProps) {
  const bucle = {
    duration: duracion,
    repeat: Infinity,
    ease: "easeInOut",
    delay: desfase,
  } as const;

  return (
    <motion.div style={quieto ? undefined : parallax}>
      <motion.div
        className="pointer-events-auto cursor-default"
        style={{ transformOrigin: origen }}
        animate={
          quieto
            ? undefined
            : { y: [0, -amplitud, 0], rotate: [-angulo, angulo, -angulo] }
        }
        whileHover={quieto ? undefined : { scale: 1.08 }}
        transition={{
          y: bucle,
          rotate: bucle,
          scale: { type: "spring", stiffness: 300, damping: 18 },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const tarjetaRef = useRef<HTMLDivElement>(null);
  const reducirMovimiento = useReducedMotion();

  // 0 cuando la tarjeta está arriba del viewport, 1 cuando terminó de salir.
  const { scrollYProgress } = useScroll({
    target: tarjetaRef,
    offset: ["start start", "end start"],
  });
  const pelotaY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const pelotaRotate = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const paloY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const paloRotate = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const quieto = Boolean(reducirMovimiento);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    // pt extra: la pelota sobresale arriba y no debe chocar con la navbar (top-4 + h-14 = 72px).
    <section className="px-4 pt-32 md:px-12 md:pt-36 lg:px-24">
      <div
        ref={tarjetaRef}
        className="relative overflow-visible rounded-3xl bg-linear-to-br from-neutral-900 via-black to-red-950 shadow-xl"
      >
        {/* Brillos del degradado: recortados a la tarjeta sin recortar la pelota */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          <motion.div
            style={reducirMovimiento ? undefined : { y: glowY }}
            className="absolute -top-24 -left-16 size-80 rounded-full bg-yellow-500/20 blur-3xl"
          />
          <div className="absolute -right-10 -bottom-24 size-72 rounded-full bg-red-600/25 blur-3xl" />
          <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10 ring-inset" />
        </div>

        <div className="relative z-10 flex min-h-[55vh] flex-col items-start justify-center gap-6 px-6 pt-16 pb-28 md:px-14 md:pt-20 md:pb-40 lg:pb-52">
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            Vivimos el deporte en equipo
          </h1>
          <p className="max-w-2xl text-lg font-medium text-yellow-500 md:text-2xl">
            Rugby y hockey en un mismo club
          </p>
          <a
            href="#contacto"
            className="rounded-2xl bg-red-600 px-6 py-3 font-semibold text-white transition-transform active:scale-95"
          >
            Asociate
          </a>
        </div>

        {/* Elementos superpuestos en diagonal: contenedores fijos, ilustraciones reemplazables */}

        {/* Pelota: margen superior derecho. En mobile -right-2 para no generar scroll horizontal */}
        <div className="pointer-events-none absolute -top-8 -right-2 z-20 md:-right-6">
          <Flotante
            parallax={{ y: pelotaY, rotate: pelotaRotate }}
            duracion={3.6}
            amplitud={10}
            angulo={6}
            quieto={quieto}
          >
            <PelotaRugby className="size-20 drop-shadow-xl md:size-24 lg:size-36" />
          </Flotante>
        </div>

        {/*
          Palo: margen inferior derecho. Entra en la tarjeta (alto - 40px):
          mobile 72px, md 120px, lg 168px; el pb del contenido es mayor en cada caso
          para que no pise el subtítulo en pantallas angostas.
          En mobile right-2 para no generar scroll horizontal.
        */}
        <div className="pointer-events-none absolute right-2 -bottom-10 z-20 md:-right-4 lg:-right-6">
          <Flotante
            parallax={{ y: paloY, rotate: paloRotate }}
            duracion={4.4}
            amplitud={6}
            angulo={4}
            desfase={0.4}
            origen="50% 85%"
            quieto={quieto}
          >
            <PaloHockey className="h-28 w-auto drop-shadow-xl md:h-40 lg:h-52" />
          </Flotante>
        </div>
      </div>
    </section>
  );
}
