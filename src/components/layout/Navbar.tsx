"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import Escudo from "@/components/Escudo";

const links = [
  { href: "#deportes", label: "Deportes" },
  { href: "#faq", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const reducirMovimiento = useReducedMotion();

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    const onResize = () => window.innerWidth >= 768 && setAbierto(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <header className="fixed top-4 left-1/2 z-40 w-[92%] max-w-5xl -translate-x-1/2">
      <nav
        aria-label="Navegación principal"
        className="flex h-14 items-center justify-between gap-4 rounded-full border border-white/10 bg-obsidian/75 pr-2 pl-3 text-white shadow-lg shadow-black/40 backdrop-blur-xl md:pl-4"
      >
        <Link href="/" onClick={cerrar} className="flex min-w-0 items-center gap-2">
          <Escudo size={40} className="size-9 shrink-0 rounded-md md:size-10" />
          <span className="truncate font-display text-lg font-extrabold tracking-wider uppercase md:text-xl">
            VGB Rugby y Hockey Club
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-sm font-medium text-neutral-300 transition-colors hover:text-gold"
            >
              {label}
            </a>
          ))}
          <Link
            href="/socio"
            className="ml-2 rounded-full bg-gold px-5 py-2 text-sm font-bold text-black transition-all hover:bg-gold-bright hover:shadow-[0_0_24px_-4px_var(--color-gold)] active:scale-95"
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
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-colors active:bg-white/10 md:hidden"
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
            className="absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-white/10 bg-surface/95 p-2 shadow-lg shadow-black/40 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={cerrar}
                    className="block rounded-2xl px-4 py-3 font-medium text-neutral-200 transition-colors hover:text-gold active:bg-white/5"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="mt-1">
                <Link
                  href="/socio"
                  onClick={cerrar}
                  className="block rounded-2xl bg-gold px-4 py-3 text-center font-bold text-black transition-all hover:bg-gold-bright active:scale-95"
                >
                  Ingresar
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
