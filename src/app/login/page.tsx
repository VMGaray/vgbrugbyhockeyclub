import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import Escudo from "@/components/Escudo";
import AvisoDemo from "@/components/AvisoDemo";
import FondoClub from "@/components/FondoClub";
import FormularioLogin from "@/components/auth/FormularioLogin";

export const metadata: Metadata = {
  title: "Ingresar al Portal de Socios",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="relative isolate">
      <FondoClub />
      <main id="contenido" className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 self-start rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-gold"
        >
          <ArrowLeft size={16} aria-hidden /> Volver a la web
        </Link>

        <AvisoDemo className="mb-4" />
        <div className="rounded-card border border-line bg-surface/80 p-6 shadow-card backdrop-blur-xl md:p-8">
          <div className="mb-8 flex items-center gap-3">
            <Escudo preload size={44} className="size-11 shrink-0" />
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold uppercase">Club OS</p>
              <h1 className="font-display text-3xl font-black text-ink uppercase">Ingresar</h1>
            </div>
          </div>
          {/* useSearchParams (para volver a la página pedida) necesita Suspense */}
          <Suspense fallback={<div className="h-72" />}>
            <FormularioLogin />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
