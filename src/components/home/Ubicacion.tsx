import { Car, Clock, MapPin, Navigation } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { MAPS_EMBED_URL, MAPS_URL, UBICACION_TEXTO } from "@/lib/club";

const datos = [
  { Icono: MapPin, titulo: "Dirección", texto: `Predio del club, ${UBICACION_TEXTO}` },
  { Icono: Clock, titulo: "Cuándo encontrarnos", texto: "Martes y jueves a la tarde, y sábados a la mañana, en horario de entrenamiento." },
  { Icono: Car, titulo: "Cómo llegar", texto: "Abrí la ubicación en Google Maps para ver el recorrido desde donde estés." },
];

export default function Ubicacion() {
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-titulo" className="section-club">
      <div className="container-club">
        <SectionHeader id="ubicacion-titulo" eyebrow="Ubicación" titulo="Vení a conocernos" />

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="relative h-80 overflow-hidden rounded-card border border-line bg-surface md:h-[28rem]">
              <iframe
                src={MAPS_EMBED_URL}
                title={`Mapa: ubicación del club en ${UBICACION_TEXTO}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 grayscale-[0.6] invert-[0.92] hue-rotate-180"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5 rounded-card border border-line bg-surface p-6 md:p-8">
              <ul className="flex flex-col gap-5">
                {datos.map(({ Icono, titulo, texto }) => (
                  <li key={titulo} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                      <Icono size={20} aria-hidden />
                    </span>
                    <div>
                      <p className="font-bold text-ink">{titulo}</p>
                      <p className="text-sm text-muted">{texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-bold text-black transition-all hover:bg-gold-bright hover:shadow-glow-gold active:scale-95"
              >
                <Navigation size={18} aria-hidden />
                Abrir en Google Maps
                <span className="sr-only"> (abre en otra pestaña)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
