import { ArrowUpRight } from "lucide-react";
import FotoConRespaldo from "@/components/FotoConRespaldo";
import InstagramIcon from "@/components/icons/InstagramIcon";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { INSTAGRAM_URL, formatearFecha, type Novedad } from "@/lib/club";

const colorEtiqueta: Record<string, string> = {
  Rugby: "bg-crimson text-white",
  Hockey: "bg-gold text-black",
  Club: "bg-white text-black",
  Socios: "bg-white/15 text-white",
};

export default function Novedades({ novedades }: { novedades: Novedad[] }) {
  const [destacada, ...resto] = [...novedades].sort((a, b) => b.fecha.localeCompare(a.fecha));
  if (!destacada) return null;

  return (
    <section id="novedades" aria-labelledby="novedades-titulo" className="section-club">
      <div className="container-club">
        <SectionHeader
          id="novedades-titulo"
          eyebrow="Novedades"
          titulo="Lo último del club"
          accion={
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold/50 hover:text-gold"
            >
              <InstagramIcon size={16} />
              Más en Instagram
              <span className="sr-only"> (abre en otra pestaña)</span>
            </a>
          }
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {[destacada, ...resto].map((n, i) => {
            const grande = i === 0;
            const f = formatearFecha(n.fecha);
            return (
              <Reveal
                key={n.titulo}
                delay={i * 0.08}
                className={grande ? "lg:col-span-3 lg:row-span-2" : "lg:col-span-2"}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors hover:border-gold/40">
                  <div className={`relative overflow-hidden ${grande ? "aspect-[16/10] lg:aspect-auto lg:min-h-80 lg:flex-1" : "aspect-[16/9] lg:aspect-[16/7]"}`}>
                    <FotoConRespaldo
                      src={n.foto}
                      alt=""
                      fill
                      sizes={grande ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
                      className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ${colorEtiqueta[n.etiqueta]}`}
                    >
                      {n.etiqueta}
                    </span>
                  </div>
                  <div className={`flex flex-col p-5 md:p-6 ${grande ? "" : "flex-1"}`}>
                    <time dateTime={n.fecha} className="text-xs font-semibold tracking-wider text-muted uppercase">
                      {f.corta}
                    </time>
                    <h3 className={`mt-2 font-bold text-ink ${grande ? "text-2xl md:text-3xl" : "text-lg"}`}>
                      {n.url ? (
                        <a href={n.url} className="after:absolute after:inset-0">
                          {n.titulo}
                        </a>
                      ) : (
                        n.titulo
                      )}
                    </h3>
                    <p className={`mt-2 text-muted ${grande ? "" : "line-clamp-2 text-sm"}`}>{n.resumen}</p>
                    {n.url && (
                      <span aria-hidden className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-gold">
                        Leer más <ArrowUpRight size={16} />
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
