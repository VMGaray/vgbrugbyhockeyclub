import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FondoClub from "@/components/FondoClub";
import WhatsAppButton from "@/components/WhatsAppButton";

/** Estructura común de las páginas públicas que no son la home (/rugby, /hockey, /galeria). */
export default function PaginaInterna({ ruta, children }: { ruta: string; children: ReactNode }) {
  return (
    <div className="relative isolate overflow-x-clip">
      <FondoClub />
      <Navbar actual={ruta} />
      <main id="contenido" tabIndex={-1} className="pt-24 outline-none md:pt-28">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

/** Migas de pan: Inicio › Página. */
export function Migas({ actual }: { actual: string }) {
  return (
    <nav aria-label="Estás en" className="mb-6 text-sm">
      <ol className="flex items-center gap-1.5 text-muted">
        <li>
          <Link href="/" className="rounded py-2 transition-colors hover:text-gold">
            Inicio
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight size={14} />
        </li>
        <li aria-current="page" className="font-semibold text-neutral-200">
          {actual}
        </li>
      </ol>
    </nav>
  );
}
