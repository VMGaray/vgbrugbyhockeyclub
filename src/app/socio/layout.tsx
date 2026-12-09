import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, LayoutDashboard, LogOut } from "lucide-react";
import Escudo from "@/components/Escudo";
import AvisoDemo from "@/components/AvisoDemo";
import FondoClub from "@/components/FondoClub";
import SocioNav from "@/components/socio/SocioNav";
import { Campanita } from "@/components/socio/Avisos";
import { resumenAvisos } from "@/lib/datos/resumen-avisos";
import { cerrarSesion } from "@/lib/auth/acciones";
import { obtenerSesion } from "@/lib/auth/sesion";

export const metadata: Metadata = {
  title: { default: "Portal del Socio", template: "%s · Portal del Socio" },
  robots: { index: false },
};

/**
 * Estructura del portal. El acceso se controla en src/proxy.ts y otra vez en cada
 * página (exigirSocioPagina) y en cada Server Action (exigirSocio).
 */
export default function SocioLayout({ children }: LayoutProps<"/socio">) {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    <div className="relative isolate">
      <FondoClub />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 py-5">
          <Link href="/socio" className="flex min-w-0 items-center gap-3">
            <Escudo preload size={36} className="size-9 shrink-0" />
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold tracking-widest text-gold uppercase">Club OS</span>
              <span className="block truncate font-display text-xl leading-tight font-black text-ink uppercase">Portal del Socio</span>
            </span>
          </Link>
          <div className="order-last w-full md:order-none md:w-auto">
            <SocioNav />
          </div>
          <Suspense fallback={<div className="h-9 w-32" />}>
            <Acciones />
          </Suspense>
        </header>
        {/* pb-32: el dock flotante de mobile no tapa el último contenido */}
        <AvisoDemo className="mb-6" />
        <main id="contenido" tabIndex={-1} className="pb-32 outline-none md:pb-20">
          {children}
        </main>
      </div>
    </div>
  );
}

async function Acciones() {
  const sesion = await obtenerSesion();
  return (
    <div className="flex shrink-0 items-center gap-1">
      {sesion && <Campanita inicial={await resumenAvisos(sesion.id)} />}
      {sesion?.rol === "admin" && (
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-gold transition-colors hover:bg-white/5"
        >
          <LayoutDashboard size={16} aria-hidden /> Panel
        </Link>
      )}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-gold"
      >
        <ArrowLeft size={16} aria-hidden />
        <span className="hidden sm:inline">Volver a la web</span>
        <span className="sm:hidden">Web</span>
      </Link>
      <form action={cerrarSesion}>
        <button
          type="submit"
          aria-label="Cerrar sesión"
          title="Cerrar sesión"
          className="rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-crimson-bright"
        >
          <LogOut size={18} aria-hidden />
        </button>
      </form>
    </div>
  );
}
