"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import Escudo from "@/components/Escudo";
import { enlacesNavegacion } from "@/lib/club";

/** Desde este ancho se muestran los links en la barra (lg de Tailwind). */
const ANCHO_DESKTOP = 1024;

/** "/#club" → "club"; "/rugby" → null (no es una sección de la home). */
const idSeccion = (href: string) => (href.startsWith("/#") ? href.slice(2) : null);

/** Sección de la home visible en pantalla, para resaltar su link (scroll-spy). En otras páginas no encuentra nada. */
function useSeccionActiva(activo: boolean) {
  const [activa, setActiva] = useState<string | null>(null);
  useEffect(() => {
    // Solo en la home: otras páginas pueden tener secciones con el mismo id (p. ej. #fixture en /rugby).
    if (!activo) return;
    const secciones = enlacesNavegacion
      .map(({ href }) => idSeccion(href))
      .map((id) => (id ? document.getElementById(id) : null))
      .filter((el): el is HTMLElement => Boolean(el));
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(`/#${e.target.id}`);
      },
      // Franja horizontal en el centro del viewport: una sola sección activa a la vez.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secciones.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [activo]);
  return activa;
}

/**
 * `actual`: ruta de la página interna en la que estamos (p. ej. "/rugby"), para marcar su link.
 * En la home no se pasa y se marca la sección visible.
 */
export default function Navbar({ actual }: { actual?: string }) {
  const [abierto, setAbierto] = useState(false);
  const reducirMovimiento = useReducedMotion();
  const seccion = useSeccionActiva(!actual);
  /** aria-current: "page" en la página actual; "location" en la sección visible de la home. */
  const marca = (href: string) => (href === actual ? "page" : href === seccion ? "location" : undefined);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    const onResize = () => window.innerWidth >= ANCHO_DESKTOP && setAbierto(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <header className="fixed top-4 left-1/2 z-40 w-[94%] max-w-6xl -translate-x-1/2">
      <nav
        aria-label="Navegación principal"
        className="flex h-14 items-center justify-between gap-4 rounded-full border border-line bg-obsidian/75 pr-2 pl-3 text-ink shadow-lg shadow-black/40 backdrop-blur-xl md:pl-4"
      >
        <Link href="/" onClick={cerrar} className="flex min-w-0 items-center gap-2 rounded-full">
          <Escudo preload size={40} className="size-9 shrink-0 rounded-md md:size-10" />
          <span className="truncate font-display text-lg font-extrabold tracking-wider uppercase md:text-xl">
            <span className="xl:hidden">VGB Rugby & Hockey</span>
            <span className="hidden xl:inline">VGB Rugby y Hockey Club</span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {enlacesNavegacion
            .filter((e) => !e.soloMenu)
            .map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={marca(href)}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  marca(href) ? "bg-white/10 text-gold" : "text-neutral-300 hover:text-gold"
                }`}
              >
                {label}
              </Link>
            ))}
          <Link
            href="/socio"
            className="ml-2 rounded-full bg-gold px-5 py-2 text-sm font-bold text-black transition-all hover:bg-gold-bright hover:shadow-glow-gold active:scale-95"
          >
            Ingresar
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="menu-mobile"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors active:bg-white/10 lg:hidden"
        >
          {abierto ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {abierto && (
          <motion.div
            id="menu-mobile"
            initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-line bg-surface/95 p-2 shadow-lg shadow-black/40 backdrop-blur-xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1">
              {enlacesNavegacion.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={cerrar}
                    aria-current={marca(href)}
                    className={`block rounded-2xl px-4 py-3 font-medium active:bg-white/5 ${
                      marca(href) ? "text-gold" : "text-neutral-200"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="col-span-2 mt-1">
                <Link
                  href="/socio"
                  onClick={cerrar}
                  className="block rounded-2xl bg-gold px-4 py-3 text-center font-bold text-black transition-all hover:bg-gold-bright active:scale-95"
                >
                  Ingresar al Portal de Socios
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
