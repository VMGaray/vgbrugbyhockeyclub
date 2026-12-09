import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, LogOut } from "lucide-react";
import Escudo from "@/components/Escudo";
import FondoClub from "@/components/FondoClub";
import AccesosRapidos from "@/components/socio/AccesosRapidos";
import DigitalCredential from "@/components/socio/DigitalCredential";
import { cerrarSesion } from "@/lib/auth/acciones";
import { exigirSocioPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";

export default function SocioDashboard() {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    <div className="relative isolate">
      <FondoClub />

      {/* pb-28: el dock flotante (BottomNav) no tapa el último contenido */}
      <main className="mx-auto max-w-5xl px-4 pt-6 pb-28 md:px-8">
        {/* Los datos dependen de quién inició sesión (cookie): se leen dentro de Suspense. */}
        <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface/40" />}>
          <Contenido />
        </Suspense>
      </main>
    </div>
  );
}

async function Contenido() {
  const sesion = await exigirSocioPagina();
  const socio = await repo.obtenerUsuario(sesion.id);
  const nombre = socio?.nombre ?? sesion.nombre;

  return (
    <>
      <header className="mb-8 flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Escudo size={36} className="size-9 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">Portal del Socio</p>
            <h1 className="truncate font-display text-3xl font-black tracking-wide text-white uppercase">
              Hola, {nombre.split(" ")[0]}
            </h1>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {sesion.rol === "admin" && (
            <Link href="/admin" className="rounded-full px-3 py-2 text-sm font-semibold text-gold transition-colors hover:bg-white/5">
              Panel
            </Link>
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-gold"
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
              className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-white/5 hover:text-crimson-bright"
            >
              <LogOut size={18} aria-hidden />
            </button>
          </form>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section aria-label="Credencial digital" className="lg:col-span-5">
          <DigitalCredential
            nombre={nombre}
            deporte={socio?.deporte ?? "—"}
            categoria={socio?.categoria ?? "—"}
            cuotaAlDia={socio?.estadoCuota !== "vencida"}
            numeroSocio={socio?.numeroSocio}
          />
        </section>

        <section aria-labelledby="accesos-titulo" className="lg:col-span-7">
          <h2 id="accesos-titulo" className="mb-4 font-display text-2xl font-black tracking-wide text-white uppercase">
            Accesos Rápidos
          </h2>
          <AccesosRapidos />
        </section>
      </div>
    </>
  );
}
