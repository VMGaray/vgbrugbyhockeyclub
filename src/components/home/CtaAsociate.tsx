import Link from "next/link";
import { ArrowRight, CalendarCheck, CreditCard, IdCard, ShoppingBag } from "lucide-react";
import Reveal from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/club";

const beneficios = [
  { Icono: IdCard, texto: "Credencial digital" },
  { Icono: CreditCard, texto: "Estado de cuota online" },
  { Icono: CalendarCheck, texto: "Reserva del quincho" },
  { Icono: ShoppingBag, texto: "Indumentaria oficial" },
];

/** Banda de conversión: invita a asociarse y muestra lo que da el Portal del Socio. */
export default function CtaAsociate() {
  return (
    <section aria-labelledby="cta-titulo" className="section-club">
      <div className="container-club">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-card border border-gold/30 bg-linear-to-br from-crimson/90 via-red-900 to-obsidian p-6 sm:p-8 md:p-14">
            <div aria-hidden className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-gold/25 blur-3xl" />
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h2 id="cta-titulo" className="font-display text-4xl leading-none font-black text-white uppercase md:text-6xl">
                  Sumate al club
                </h2>
                <p className="mt-4 max-w-md text-lg text-white/85">
                  Hacete socio y accedé a tu portal: cuota, reservas, indumentaria y tus logros con la camiseta.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-black transition-all hover:bg-gold-bright hover:shadow-glow-gold active:scale-95"
                  >
                    Quiero asociarme
                    <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <Link
                    href="/socio"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    Ya soy socio
                  </Link>
                </div>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {beneficios.map(({ Icono, texto }) => (
                  <li
                    key={texto}
                    className="flex min-w-0 flex-col gap-3 rounded-2xl border border-white/15 bg-black/25 p-3.5 backdrop-blur-sm sm:p-4 md:p-5"
                  >
                    <Icono size={24} className="text-gold" aria-hidden />
                    <span className="text-sm font-semibold break-words hyphens-auto text-white sm:text-base">{texto}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
