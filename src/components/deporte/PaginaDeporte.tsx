import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Images, MapPin, MessageCircle, Trophy, Users } from "lucide-react";
import FotoConRespaldo from "@/components/FotoConRespaldo";
import Galeria from "@/components/galeria/Galeria";
import CtaAsociate from "@/components/home/CtaAsociate";
import PaginaInterna, { Migas } from "@/components/layout/PaginaInterna";
import SectionHeader from "@/components/ui/SectionHeader";
import TarjetaPartido from "./TarjetaPartido";
import { FIXTURE_PROVISORIO, leerResultado, paginasDeporte, whatsappCon, type PaginaDeporte as Pagina } from "@/lib/club";
import { deportesPublicos, fixturePublico, fotosPublicas, plantelPublico } from "@/lib/datos/publico";
import { esCuerpoTecnico, type Integrante } from "@/lib/datos/tipos";

const iniciales = (nombre: string) =>
  nombre
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const plural = (n: number, palabra: string) => `${n} ${palabra}${n === 1 ? "" : "s"}`;

const subnav = [
  { href: "#categorias", label: "Categorías y horarios" },
  { href: "#plantel", label: "Plantel" },
  { href: "#fixture", label: "Fixture" },
  { href: "#resultados", label: "Resultados" },
  { href: "#fotos", label: "Fotos" },
];

/**
 * Página de un deporte: presentación, categorías con horarios, plantel y cuerpo técnico,
 * próximas fechas, resultados y fotos. Todo sale de lo que se carga en el panel admin.
 */
export default async function PaginaDeporte({ deporte }: { deporte: Pagina["deporte"] }) {
  const pagina = paginasDeporte.find((p) => p.deporte === deporte)!;
  const otra = paginasDeporte.find((p) => p.deporte !== deporte)!;
  const [deportes, fixture, plantel, fotos] = await Promise.all([
    deportesPublicos(),
    fixturePublico(),
    plantelPublico(deporte),
    fotosPublicas(),
  ]);

  const info = deportes.find((d) => d.nombre === deporte);
  const categorias = info?.categorias ?? [];
  const partidos = fixture.filter((p) => p.deporte === deporte);
  const proximos = partidos.filter((p) => !p.resultado);
  const resultados = partidos.filter((p) => p.resultado).reverse();
  const balance = resultados.reduce(
    (t, p) => {
      const r = leerResultado(p.resultado);
      if (r) t[r.estado]++;
      return t;
    },
    { ganado: 0, empatado: 0, perdido: 0 },
  );
  const fotosDeporte = fotos.filter((f) => f.etiqueta === deporte);
  // Agrupado por categoría, en el orden en que aparecen las categorías del deporte.
  const porCategoria = new Map<string, Integrante[]>();
  for (const c of categorias) porCategoria.set(c.nombre, []);
  for (const i of plantel) porCategoria.set(i.categoria, [...(porCategoria.get(i.categoria) ?? []), i]);
  for (const [c, lista] of porCategoria) if (lista.length === 0) porCategoria.delete(c);
  const plantelDeEjemplo = plantel.some((i) => /ejemplo|a confirmar/i.test(i.nombre));
  const titulo = `${deporte.toLowerCase()}-titulo`;

  return (
    <PaginaInterna ruta={pagina.href}>
      {/* Presentación: texto a un lado y foto al otro (nunca texto encima de la foto). */}
      <section aria-labelledby={titulo} className="container-club pb-12 md:pb-16">
        <Migas actual={deporte} />
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">
              <span aria-hidden className="h-px w-8 bg-gold" />
              Deportes del club
            </p>
            <h1 id={titulo} className="font-display text-6xl leading-[0.9] font-black text-ink uppercase sm:text-7xl md:text-8xl">
              {deporte}
            </h1>
            <p className="mt-3 font-display text-2xl font-black tracking-wide text-gold uppercase md:text-3xl">{pagina.lema}</p>
            <p className="mt-5 max-w-xl text-lg text-neutral-300">{pagina.intro}</p>

            <dl className="mt-8 grid max-w-md grid-cols-3 gap-3">
              {[
                { n: categorias.length, t: categorias.length === 1 ? "categoría" : "categorías" },
                { n: proximos.length, t: proximos.length === 1 ? "próxima fecha" : "próximas fechas" },
                { n: fotosDeporte.length, t: "fotos" },
              ].map(({ n, t }) => (
                <div key={t} className="rounded-2xl border border-line bg-surface/70 p-3 text-center">
                  <dt className="sr-only">{t}</dt>
                  <dd>
                    <span className="block font-display text-4xl leading-none font-black text-ink">{n}</span>
                    <span aria-hidden className="text-xs text-muted">
                      {t}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappCon(`¡Hola! Quiero venir a probar ${deporte.toLowerCase()} en el VGB Rugby y Hockey Club.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-7 py-3.5 font-bold text-white shadow-lg shadow-crimson/30 transition-all hover:bg-red-500 active:scale-95"
              >
                <MessageCircle size={18} aria-hidden />
                Quiero probar {deporte.toLowerCase()}
                <span className="sr-only"> (abre WhatsApp)</span>
              </a>
              <a
                href="#categorias"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/5 px-7 py-3.5 font-bold text-ink transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Clock size={18} aria-hidden />
                Ver horarios
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line shadow-card">
            <FotoConRespaldo src={pagina.foto} alt={pagina.fotoAlt} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>

        {/* Índice de la página */}
        <nav aria-label={`Secciones de ${deporte}`} className="-mx-4 mt-10 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0">
          <ul className="flex w-max gap-2">
            {subnav.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="block rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-semibold whitespace-nowrap text-neutral-200 transition-colors hover:border-gold/50 hover:text-gold pointer-coarse:py-2.5"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* Categorías y horarios */}
      <section id="categorias" aria-labelledby="categorias-titulo" className="section-club pt-8 md:pt-12">
        <div className="container-club">
          <SectionHeader id="categorias-titulo" eyebrow="Categorías" titulo="Horarios de entrenamiento" descripcion="La primera clase es para probar, sin compromiso." />
          {categorias.length === 0 ? (
            <p className="rounded-card border border-dashed border-line p-8 text-center text-muted">Pronto publicamos las categorías.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {categorias.map((c) => (
                <li key={c.id} className="flex flex-col rounded-card border border-line bg-surface p-6">
                  <h3 className="flex flex-wrap items-center gap-2 font-display text-3xl font-black text-ink uppercase">
                    {c.nombre}
                    {c.edad && (
                      <span className="rounded-full border border-gold/30 bg-gold/15 px-2.5 py-0.5 font-sans text-xs font-semibold tracking-normal text-gold normal-case">
                        {c.edad}
                      </span>
                    )}
                  </h3>
                  <ul className="mt-4 flex flex-col gap-3">
                    {c.horarios.map((h, i) => (
                      <li key={i} className="flex gap-3">
                        <CalendarDays size={18} aria-hidden className="mt-0.5 shrink-0 text-gold" />
                        <div>
                          <p className="font-semibold text-neutral-100">
                            {h.dias} · <span className="font-mono text-sm">{h.hora}</span>
                          </p>
                          {h.lugar && (
                            <p className="flex items-center gap-1 text-sm text-muted">
                              <MapPin size={14} aria-hidden /> {h.lugar}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {c.entrenadores && c.entrenadores.length > 0 && (
                    <p className="mt-4 flex gap-2 border-t border-line pt-4 text-sm text-muted">
                      <Users size={16} aria-hidden className="mt-0.5 shrink-0 text-gold" />
                      <span>
                        {c.entrenadores.length > 1 ? "Entrenadores" : "Entrenador/a"}:{" "}
                        <span className="font-semibold text-neutral-200">{c.entrenadores.join(" y ")}</span>
                      </span>
                    </p>
                  )}
                  {c.nota && <p className="mt-2 text-sm text-muted">{c.nota}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Plantel */}
      <section id="plantel" aria-labelledby="plantel-titulo" className="section-club">
        <div className="container-club">
          <SectionHeader
            id="plantel-titulo"
            eyebrow="Plantel"
            titulo="Quiénes defienden la camiseta"
            descripcion={plantelDeEjemplo ? "Algunos nombres son de ejemplo hasta que el club cargue el plantel real." : "Cuerpo técnico y jugadores de cada categoría."}
          />
          {porCategoria.size === 0 ? (
            <p className="rounded-card border border-dashed border-line p-8 text-center text-muted">Pronto publicamos el plantel.</p>
          ) : (
            <div className="flex flex-col gap-10">
              {[...porCategoria].map(([categoria, integrantes]) => (
                <BloquePlantel key={categoria} categoria={categoria} integrantes={integrantes} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Fixture */}
      <section id="fixture" aria-labelledby="fixture-titulo" className="section-club">
        <div className="container-club">
          <SectionHeader
            id="fixture-titulo"
            eyebrow="Fixture"
            titulo="Próximas fechas"
            descripcion={FIXTURE_PROVISORIO ? "Calendario provisorio: las fechas y rivales se confirman cuando se publique el torneo." : undefined}
          />
          {proximos.length === 0 ? (
            <p className="flex items-center gap-3 rounded-card border border-dashed border-line p-6 text-muted">
              <CalendarDays aria-hidden /> Todavía no hay fechas cargadas.
            </p>
          ) : (
            <ol className="flex flex-col gap-3">
              {proximos.map((p) => (
                <li key={p.id}>
                  <TarjetaPartido partido={p} />
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Resultados */}
      <section id="resultados" aria-labelledby="resultados-titulo" className="section-club">
        <div className="container-club">
          <SectionHeader
            id="resultados-titulo"
            eyebrow="Resultados"
            titulo="Cómo nos fue"
            accion={
              resultados.length > 0 && (
                <p className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-neutral-200">
                  <Trophy size={16} aria-hidden className="text-gold" />
                  {plural(balance.ganado, "ganado")} · {plural(balance.empatado, "empatado")} · {plural(balance.perdido, "perdido")}
                </p>
              )
            }
          />
          {resultados.length === 0 ? (
            <p className="rounded-card border border-dashed border-line p-6 text-muted">Todavía no hay resultados cargados.</p>
          ) : (
            <ol className="flex flex-col gap-3">
              {resultados.map((p) => (
                <li key={p.id}>
                  <TarjetaPartido partido={p} />
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Fotos */}
      <section id="fotos" aria-labelledby="fotos-titulo" className="section-club">
        <div className="container-club">
          <SectionHeader
            id="fotos-titulo"
            eyebrow="Fotos"
            titulo={`${deporte} en imágenes`}
            accion={
              <Link
                href="/galeria"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Images size={16} aria-hidden />
                Toda la galería
              </Link>
            }
          />
          {fotosDeporte.length === 0 ? (
            <p className="rounded-card border border-dashed border-line p-6 text-muted">Pronto vamos a subir fotos.</p>
          ) : (
            <Galeria fotos={fotosDeporte.slice(0, 12)} />
          )}
        </div>
      </section>

      <div className="container-club">
        <Link
          href={otra.href}
          className="group flex items-center justify-between gap-4 rounded-card border border-line bg-surface p-6 transition-colors hover:border-gold/40 md:p-8"
        >
          <span>
            <span className="block text-xs font-semibold tracking-[0.3em] text-gold uppercase">El otro deporte del club</span>
            <span className="mt-1 block font-display text-4xl font-black text-ink uppercase md:text-5xl">{otra.deporte}</span>
          </span>
          <ArrowRight size={28} aria-hidden className="shrink-0 text-gold transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <CtaAsociate />
    </PaginaInterna>
  );
}

function BloquePlantel({ categoria, integrantes }: { categoria: string; integrantes: Integrante[] }) {
  const tecnicos = integrantes.filter((i) => esCuerpoTecnico(i.rol));
  const jugadores = integrantes.filter((i) => !esCuerpoTecnico(i.rol));
  return (
    <div>
      <h3 className="mb-4 font-display text-3xl font-black text-ink uppercase">{categoria}</h3>
      {tecnicos.length > 0 && (
        <>
          <h4 className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted uppercase">Cuerpo técnico</h4>
          <ul className="mb-6 flex flex-wrap gap-2">
            {tecnicos.map((i) => (
              <li key={i.id} className="flex items-center gap-3 rounded-full border border-gold/25 bg-gold/10 py-1.5 pr-4 pl-1.5">
                <span aria-hidden className="flex size-8 items-center justify-center rounded-full bg-gold text-xs font-black text-black">
                  {iniciales(i.nombre)}
                </span>
                <span className="text-sm">
                  <span className="font-semibold text-ink">{i.nombre}</span>
                  <span className="text-muted"> · {i.rol}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      {jugadores.length > 0 && (
        <>
          <h4 className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted uppercase">Plantel</h4>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {jugadores.map((i) => (
              <li key={i.id} className="flex flex-col items-center rounded-2xl border border-line bg-surface p-4 text-center">
                <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-surface-2 font-display text-2xl font-black text-gold ring-1 ring-line">
                  {iniciales(i.nombre)}
                </span>
                <span className="mt-3 text-sm leading-tight font-semibold text-ink">{i.nombre}</span>
                {i.puesto && <span className="mt-1 text-xs text-muted">{i.puesto}</span>}
                {i.rol === "Capitán/a" && (
                  <span className="mt-2 rounded-full bg-crimson px-2 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">{i.rol}</span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
