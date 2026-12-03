"use client";

import { type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { MapPin, Navigation } from "lucide-react";
import FotoConRespaldo from "@/components/FotoConRespaldo";
import Reveal from "@/components/Reveal";
import { MAPS_URL, UBICACION_TEXTO } from "@/lib/club";

/** Grados máximos de inclinación en cada eje. */
const INCLINACION = 7;
const resorte = { stiffness: 180, damping: 18, mass: 0.4 };

type TarjetaTiltProps = {
  foto: string;
  alt: string;
  sizes: string;
  className?: string;
  children: ReactNode;
};

/**
 * Tarjeta con inclinación 3D que sigue al mouse y un brillo que acompaña al cursor.
 * La foto va en una capa recortada (overflow-hidden aplana el 3D) y el texto en
 * otra capa adelantada con translateZ, así "flota" sobre la foto.
 * Con prefers-reduced-motion queda plana.
 */
function TarjetaTilt({ foto, alt, sizes, className = "", children }: TarjetaTiltProps) {
  const reducirMovimiento = useReducedMotion();

  // Posición del mouse normalizada: -0.5 (borde izq./sup.) a 0.5 (der./inf.).
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [INCLINACION, -INCLINACION]), resorte);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-INCLINACION, INCLINACION]), resorte);
  const brilloX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const brilloY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);
  const brillo = useMotionTemplate`radial-gradient(circle at ${brilloX} ${brilloY}, rgb(253 224 71 / 0.18), transparent 55%)`;

  const mover = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const salir = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={`perspective-1000 ${className}`}>
      <motion.div
        onMouseMove={reducirMovimiento ? undefined : mover}
        onMouseLeave={reducirMovimiento ? undefined : salir}
        style={reducirMovimiento ? undefined : { rotateX, rotateY }}
        className="group preserve-3d relative h-full min-h-[300px] rounded-3xl border border-white/10 bg-surface shadow-2xl shadow-black/50 transition-colors duration-300 hover:border-gold/50"
      >
        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <FotoConRespaldo
            src={foto}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/40 to-transparent" />
          {!reducirMovimiento && (
            <motion.div
              aria-hidden
              style={{ background: brillo }}
              className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
        </div>

        <div className="relative flex h-full flex-col justify-end p-6 [transform:translateZ(40px)] md:p-8">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="mb-3 inline-flex w-fit rounded-full border border-gold/30 bg-gold/15 px-3 py-1 text-xs font-bold tracking-wider text-gold uppercase backdrop-blur-sm">
      {children}
    </span>
  );
}

const tituloTarjeta = "font-display text-3xl font-black text-white uppercase md:text-4xl";

export default function IdentidadBento() {
  return (
    <section aria-labelledby="identidad-titulo" className="px-4 py-16 md:px-12 md:py-24 lg:px-24">
      <Reveal>
        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">Identidad</p>
        <h2
          id="identidad-titulo"
          className="mb-10 font-display text-3xl font-black text-white uppercase md:text-5xl"
        >
          Nuestra piel, nuestra casa
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        <Reveal className="h-full md:col-span-2 lg:row-span-2">
          <TarjetaTilt
            foto="/fotoclubaerea.jpg"
            alt="Vista aérea del predio del VGB Rugby y Hockey Club"
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="h-full min-h-[380px] lg:min-h-[560px]"
          >
            <h3 className={`${tituloTarjeta} md:text-5xl`}>Nuestro Predio en VGB</h3>
            <p className="mt-2 flex items-center gap-2 text-neutral-300">
              <MapPin size={16} className="shrink-0 text-gold" aria-hidden />
              {UBICACION_TEXTO}
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-black transition-all hover:bg-gold-bright hover:shadow-[0_0_24px_-4px_var(--color-gold)] active:scale-95"
            >
              <Navigation size={16} aria-hidden />
              Cómo llegar
            </a>
          </TarjetaTilt>
        </Reveal>

        <Reveal delay={0.1} className="h-full">
          <TarjetaTilt
            foto="/fotos/camiseta-1.jpg"
            alt="Nueva camiseta del club"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="h-full"
          >
            <Badge>Nueva Indumentaria</Badge>
            <h3 className={tituloTarjeta}>Garra y Equipo</h3>
          </TarjetaTilt>
        </Reveal>

        <Reveal delay={0.2} className="h-full">
          <TarjetaTilt
            foto="/fotos/camiseta-2.jpg"
            alt="Camiseta de la temporada actual"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="h-full"
          >
            <Badge>Temporada Actual</Badge>
            <h3 className={tituloTarjeta}>Identidad VGBRHC</h3>
          </TarjetaTilt>
        </Reveal>
      </div>
    </section>
  );
}
