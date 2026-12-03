import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Escudo from "@/components/Escudo";
import FondoClub from "@/components/FondoClub";
import AccesosRapidos from "@/components/socio/AccesosRapidos";
import DigitalCredential from "@/components/socio/DigitalCredential";

export default function SocioDashboard() {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    <div className="relative isolate">
      <FondoClub />

      {/* pb-28: el dock flotante (BottomNav) no tapa el último contenido */}
      <main className="mx-auto max-w-5xl px-4 pt-6 pb-28 md:px-8">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Escudo size={36} className="size-9 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
                Portal del Socio
              </p>
              <h1 className="truncate font-display text-3xl font-black tracking-wide text-white uppercase">
                Hola, Sofía
              </h1>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-gold"
          >
            <ArrowLeft size={16} aria-hidden />
            <span className="hidden sm:inline">Volver a la web</span>
            <span className="sm:hidden">Web</span>
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section aria-label="Credencial digital" className="lg:col-span-5">
            <DigitalCredential nombre="Sofía Martínez" deporte="Hockey Femenino" categoria="Primera" />
          </section>

          <section aria-labelledby="accesos-titulo" className="lg:col-span-7">
            <h2
              id="accesos-titulo"
              className="mb-4 font-display text-2xl font-black tracking-wide text-white uppercase"
            >
              Accesos Rápidos
            </h2>
            <AccesosRapidos />
          </section>
        </div>
      </main>
    </div>
  );
}
