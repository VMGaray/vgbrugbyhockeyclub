"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowRight, IdCard } from "lucide-react";
import FotoConRespaldo from "@/components/FotoConRespaldo";

const contenedor: Variants = {
  oculto: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  oculto: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reducirMovimiento = useReducedMotion();

  // 0 con el hero arriba del viewport, 1 cuando terminó de salir.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fotoY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contenidoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contenidoOpacidad = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    // Celular/tablet: la foto va arriba completa (debajo de la navbar flotante) y el texto abajo.
    // Escritorio (xl): texto a la izquierda y foto anclada a la derecha, fundida con el fondo,
    // para que se vean todos los jugadores sin que el título los tape.
    <section className="px-2 pt-2 md:px-4 md:pt-4">
      <div
        ref={ref}
        className="relative isolate flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-obsidian pt-20 md:pt-24 xl:h-[min(88vh,44vw)] xl:min-h-[540px] xl:flex-row xl:items-center xl:pt-0"
      >
        {/* Brillo dorado sutil detrás del texto */}
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_15%_80%,rgb(234_179_8/0.10),transparent_55%)]"
        />

        {/* Foto: en celular mantiene su proporción (3:2) para que entren los 6 jugadores;
            en escritorio ocupa el 62% derecho. La máscara (globals.css) funde los bordes
            con el fondo sin dejar cortes visibles. */}
        <div className="hero-foto-mascara relative aspect-[3/2] w-full overflow-hidden xl:absolute xl:inset-y-0 xl:right-0 xl:aspect-auto xl:w-[62%]">
          <motion.div
            aria-hidden
            style={reducirMovimiento ? undefined : { y: fotoY }}
            className="absolute inset-0"
          >
            <FotoConRespaldo
              src="/fotos/hero-club.jpg"
              alt=""
              fill
              preload
              sizes="(min-width: 1280px) 62vw, 100vw"
              className="object-cover object-[15%_center]"
            />
          </motion.div>

        </div>

        <MotionConfig reducedMotion="user">
          <motion.div
            style={reducirMovimiento ? undefined : { y: contenidoY, opacity: contenidoOpacidad }}
            className="relative w-full xl:w-auto"
          >
            <motion.div
              variants={contenedor}
              initial="oculto"
              animate="visible"
              className="flex flex-col items-start gap-5 px-5 pb-10 sm:px-10 md:pb-14 xl:mt-0 xl:max-w-[34rem] xl:gap-6 xl:pt-20 xl:pb-0 xl:pl-14 xl:pr-0 2xl:max-w-[46rem] 2xl:pl-16"
            >
              <motion.p
                variants={item}
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/40 py-1.5 pr-4 pl-1.5 text-[11px] font-semibold tracking-[0.16em] text-neutral-200 sm:tracking-[0.25em] backdrop-blur-md sm:text-xs"
              >
                {/* Franja del club */}
                <span aria-hidden className="flex h-5 overflow-hidden rounded-full ring-1 ring-white/20">
                  <span className="w-2.5 bg-black" />
                  <span className="w-2.5 bg-crimson" />
                  <span className="w-2.5 bg-gold" />
                </span>
                VILLA GENERAL BELGRANO · CÓRDOBA
              </motion.p>

              <motion.h1
                variants={item}
                className="font-display text-5xl leading-[0.95] font-black tracking-tight text-white uppercase drop-shadow-[0_4px_24px_rgb(0_0_0/0.6)] sm:text-7xl xl:text-6xl 2xl:text-8xl"
              >
                Un mismo escudo.
                <br />
                <span className="bg-linear-to-r from-gold to-gold-bright bg-clip-text text-transparent">
                  Dos pasiones.
                </span>
              </motion.h1>

              <motion.p variants={item} className="max-w-md text-lg text-neutral-300 md:text-xl">
                Rugby y Hockey en el corazón del Valle de Calamuchita. Formación, competencia y
                tercer tiempo.
              </motion.p>

              {/* Celular: botones a lo ancho (más fáciles de tocar); desde sm, uno al lado del otro. */}
              <motion.div variants={item} className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <a
                  href="#contacto"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-7 py-3.5 font-bold text-white shadow-lg shadow-crimson/30 transition-all hover:bg-red-500 active:scale-95"
                >
                  Asociate ahora
                  <ArrowRight
                    size={18}
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </a>
                <Link
                  href="/socio"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-md transition-all hover:border-gold/50 hover:bg-white/15 active:scale-95"
                >
                  <IdCard size={18} aria-hidden />
                  Portal de Socios
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </MotionConfig>
      </div>
    </section>
  );
}
