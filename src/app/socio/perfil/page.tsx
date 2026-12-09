import type { Metadata } from "next";
import { Suspense } from "react";
import { Award, HeartPulse, Medal, Megaphone, Star, type LucideIcon } from "lucide-react";
import DigitalCredential from "@/components/socio/DigitalCredential";
import EditarContacto from "@/components/socio/EditarContacto";
import { TituloPortal, TituloSeccion } from "@/components/socio/Bloques";
import { Esqueleto, Insignia, Vacio } from "@/components/admin/Encabezado";
import { exigirSocioPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";
import { diasEntre } from "@/lib/datos/cuota";
import type { TipoMencion } from "@/lib/datos/tipos";
import { fechaCorta } from "@/lib/formato";
import { qrSvg, textoCarnet } from "@/lib/qr";

export const metadata: Metadata = { title: "Mi perfil" };

export default function PerfilPage() {
  return (
    <>
      <TituloPortal eyebrow="Mi perfil" titulo="Carnet y logros" />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

const iconoMencion: Record<TipoMencion, LucideIcon> = { Premio: Award, Mención: Star, Convocatoria: Megaphone, Logro: Medal };

async function Contenido() {
  const sesion = await exigirSocioPagina();
  const [socio, menciones] = await Promise.all([repo.obtenerUsuario(sesion.id), repo.listarMenciones(sesion.id)]);
  if (!socio) return <Vacio>No encontramos tu ficha de socio.</Vacio>;

  const hoy = hoyISO();
  const apto = socio.aptoMedicoVence;
  const aptoDias = apto ? diasEntre(hoy, apto) : undefined;

  const datos: [string, string][] = [
    ["N° de socio", socio.numeroSocio],
    ["DNI", socio.dni],
    ["Deporte", socio.deporte],
    ["Categoría", socio.categoria],
    ["Email", socio.email],
    ["Teléfono", socio.telefono ?? "—"],
    ["Socio desde", socio.socioDesde ? fechaCorta(socio.socioDesde) : "—"],
  ];

  return (
    <div className="flex flex-col gap-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section aria-label="Carnet digital" className="flex flex-col items-center gap-3 lg:col-span-5 lg:items-start">
          <DigitalCredential
            nombre={socio.nombre}
            deporte={socio.deporte}
            categoria={socio.categoria}
            cuotaAlDia={socio.estadoCuota === "al_dia"}
            numeroSocio={socio.numeroSocio}
            qrSvg={await qrSvg(textoCarnet(socio))}
            pie={socio.socioDesde ? `Socio desde ${socio.socioDesde.slice(0, 4)}` : undefined}
          />
          <p className="text-xs text-muted">Tocá el ícono del QR para mostrar tu código en la entrada.</p>
        </section>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <section aria-labelledby="datos-titulo" className="rounded-card border border-line bg-surface p-6">
            <TituloSeccion id="datos-titulo" accion={<EditarContacto email={socio.email} telefono={socio.telefono} />}>
              Mis datos
            </TituloSeccion>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              {datos.map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-xs font-semibold tracking-widest text-muted uppercase">{k}</dt>
                  <dd className="truncate font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs text-muted">¿Algún dato está mal? Avisá en la secretaría para corregir DNI, deporte o categoría.</p>
          </section>

          <section
            aria-label="Apto médico"
            className={`flex items-center gap-4 rounded-card border p-5 ${
              aptoDias === undefined || aptoDias < 0 ? "border-crimson/40 bg-crimson/10" : aptoDias <= 30 ? "border-gold/40 bg-gold/10" : "border-line bg-surface"
            }`}
          >
            <HeartPulse size={28} aria-hidden className={aptoDias !== undefined && aptoDias >= 0 ? "text-emerald-300" : "text-crimson-bright"} />
            <div className="min-w-0 flex-1">
              <p className="font-bold text-ink">Apto médico</p>
              <p className="text-sm text-muted">
                {apto === undefined
                  ? "No tenemos registrado tu apto médico. Presentalo en la secretaría."
                  : aptoDias! < 0
                    ? `Venció el ${fechaCorta(apto)}. Renovalo para poder jugar.`
                    : `Vigente hasta el ${fechaCorta(apto)}.`}
              </p>
            </div>
            <Insignia tono={aptoDias === undefined || aptoDias < 0 ? "peligro" : aptoDias <= 30 ? "alerta" : "ok"}>
              {aptoDias === undefined ? "Falta" : aptoDias < 0 ? "Vencido" : aptoDias <= 30 ? "Por vencer" : "Vigente"}
            </Insignia>
          </section>
        </div>
      </div>

      <section id="menciones" aria-labelledby="menciones-titulo" className="scroll-mt-8">
        <TituloSeccion id="menciones-titulo">Menciones y premios</TituloSeccion>
        {menciones.length === 0 ? (
          <Vacio>Todavía no tenés menciones. ¡Seguí sumando en la cancha y en el club!</Vacio>
        ) : (
          <ol className="relative flex flex-col gap-4 border-l border-gold/30 pl-6 md:ml-4">
            {menciones.map((m) => {
              const Icono = iconoMencion[m.tipo];
              return (
                <li key={m.id} className="relative">
                  <span className="absolute top-5 -left-[2.4rem] flex size-8 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-gold">
                    <Icono size={16} aria-hidden />
                  </span>
                  <article className="rounded-card border border-line bg-surface p-5 transition-colors hover:border-gold/30">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-xs font-bold tracking-widest text-gold uppercase">{m.tipo}</span>
                      <time dateTime={m.fecha} className="text-xs text-muted">
                        {fechaCorta(m.fecha)}
                      </time>
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-black text-ink uppercase">{m.titulo}</h3>
                    {m.detalle && <p className="mt-1 text-sm text-neutral-300">{m.detalle}</p>}
                  </article>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}
