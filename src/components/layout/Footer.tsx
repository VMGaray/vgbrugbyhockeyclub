import Link from "next/link";
import { MapPin, MessageCircle, Navigation } from "lucide-react";
import Escudo from "@/components/Escudo";
import InstagramIcon from "@/components/icons/InstagramIcon";
import {
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  MAPS_URL,
  UBICACION_TEXTO,
  WHATSAPP_TEXTO,
  WHATSAPP_URL,
  enlacesNavegacion,
} from "@/lib/club";

// py-2: cada link mide ~36px de alto, cómodo para tocar en el celular.
const enlaceFooter = "inline-block py-2 text-muted transition-colors hover:text-gold";
const tituloFooter = "mb-5 font-display text-xl tracking-wider text-gold uppercase";
const botonOscuro =
  "inline-flex items-center gap-3 rounded-full border border-line bg-white/5 px-5 py-3 text-sm font-semibold text-ink transition-all hover:border-gold/50 hover:text-gold active:scale-95";

export default function Footer() {
  return (
    // pb extra en mobile: el botón flotante de WhatsApp no tapa la última línea
    <footer id="contacto" className="scroll-mt-24 border-t border-line bg-black pt-16 pb-28 text-ink md:pb-10">
      <div className="container-club">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start gap-4">
            <Escudo size={88} className="size-20" />
            <p className="font-display text-2xl font-black tracking-wider uppercase">VGB Rugby y Hockey Club</p>
            <p className="max-w-xs text-sm text-muted">Rugby y Hockey en el corazón del Valle de Calamuchita.</p>
          </div>

          <nav aria-label="Secciones">
            <h2 className={tituloFooter}>El club</h2>
            <ul className="grid grid-cols-2 gap-x-4 text-sm sm:grid-cols-1">
              {enlacesNavegacion.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={enlaceFooter}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#faq" className={enlaceFooter}>
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link href="/socio" className={enlaceFooter}>
                  Portal de Socios
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={tituloFooter}>Contacto</h2>
            <ul className="flex flex-col items-start gap-4">
              <li className="flex items-center gap-3 text-sm text-neutral-300">
                <MapPin size={18} className="shrink-0 text-gold" aria-hidden />
                {UBICACION_TEXTO}
              </li>
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={botonOscuro}>
                  <Navigation size={16} aria-hidden />
                  Cómo llegar
                  <span className="sr-only"> (abre Google Maps)</span>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={botonOscuro}>
                  <MessageCircle size={18} className="shrink-0" aria-hidden />
                  <span>
                    {WHATSAPP_TEXTO}
                    <span className="sr-only"> (abre WhatsApp)</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={tituloFooter}>Redes</h2>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={botonOscuro}>
              <InstagramIcon size={18} className="shrink-0" />
              <span>
                {INSTAGRAM_USUARIO}
                <span className="sr-only"> en Instagram</span>
              </span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© VGB Rugby y Hockey Club · Villa General Belgrano, Córdoba</p>
          <p className="flex items-center gap-2">
            <span aria-hidden className="flex h-2 overflow-hidden rounded-full">
              <span className="w-3 bg-white/80" />
              <span className="w-3 bg-crimson" />
              <span className="w-3 bg-gold" />
            </span>
            Hecho con pasión en el Valle
          </p>
        </div>
      </div>
    </footer>
  );
}
