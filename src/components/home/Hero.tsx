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
  const fotoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contenidoY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contenidoOpacidad = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    // La navbar flotante (fixed top-4) queda encima de la foto, como en una portada.
    <section className="px-2 pt-2 md:px-4 md:pt-4">
      <div
        ref={ref}
        className="relative isolate flex min-h-[88vh] items-end overflow-hidden rounded-3xl border border-white/10 bg-surface"
      >
        {/* Foto con parallax: más alta que el contenedor para que no se vea el borde al moverse */}
        <motion.div
          aria-hidden
          style={reducirMovimiento ? undefined : { y: fotoY }}
          className="absolute inset-x-0 -top-[10%] -z-10 h-[120%]"
        >
          <FotoConRespaldo
            src="/fotos/hero-club.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Doble degradado + viñeta para que el texto se lea sobre cualquier foto */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-obsidian via-obsidian/55 to-obsidian/10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-obsidian/85 via-obsidian/35 to-transparent" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(9_9_11/0.65)_100%)]"
        />

        <MotionConfig reducedMotion="user">
          <motion.div
            style={reducirMovimiento ? undefined : { y: contenidoY, opacity: contenidoOpacidad }}
            className="w-full"
          >
            <motion.div
              variants={contenedor}
              initial="oculto"
              animate="visible"
              className="flex max-w-5xl flex-col items-start gap-6 px-5 pt-32 pb-12 sm:px-10 md:pb-16 lg:px-16 lg:pb-20"
            >
              <motion.p
                variants={item}
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/40 py-1.5 pr-4 pl-1.5 text-[11px] font-semibold tracking-[0.25em] text-neutral-200 backdrop-blur-md sm:text-xs"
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
                className="font-display text-5xl leading-[0.95] font-black tracking-tight text-white uppercase sm:text-7xl lg:text-8xl"
              >
                Un mismo escudo.
                <br />
                <span className="bg-linear-to-r from-gold to-gold-bright bg-clip-text text-transparent">
                  Dos pasiones.
                </span>
              </motion.h1>

              <motion.p variants={item} className="max-w-xl text-lg text-neutral-300 md:text-xl">
                Rugby y Hockey en el corazón del Valle de Calamuchita. Formación, competencia y
                tercer tiempo.
              </motion.p>

              <motion.div variants={item} className="mt-2 flex flex-wrap gap-3">
                <a
                  href="#contacto"
                  className="group inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 font-bold text-white shadow-lg shadow-crimson/30 transition-all hover:bg-red-500 active:scale-95"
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-md transition-all hover:border-gold/50 hover:bg-white/15 active:scale-95"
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
