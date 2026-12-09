import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Award, CalendarCheck, CircleAlert, Check, Newspaper, ShoppingBag, Trophy, Users, Wallet, X } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import Encabezado, { Esqueleto, Insignia, Vacio } from "@/components/admin/Encabezado";
import { BotonAccion } from "@/components/admin/Botones";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO, sumarDias } from "@/lib/datos/fechas";
import { fechaCorta, formatearPesos } from "@/lib/formato";
import { aprobarPago, rechazarPago } from "./acciones";

export default function AdminResumen() {
  return (
    <>
      <Encabezado titulo="Resumen" descripcion="Cómo está el club hoy: cuotas, pagos para aprobar y próximas reservas." />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

const iniciales = (nombre: string) =>
  nombre
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

async function Contenido() {
  const sesion = await exigirAdminPagina();
  const [socios, pagos, reservas, fixture, pedidos] = await Promise.all([
    repo.listarSocios(),
    repo.listarPagosPendientes(),
    repo.listarReservas(),
    repo.listarFixture(),
    repo.listarPedidos(),
  ]);
  const pedidosNuevos = pedidos.filter((p) => p.estado === "pendiente").length;

  const hoy = hoyISO();
  const vencidas = socios.filter((s) => s.estadoCuota === "vencida").length;
  const porVencer = socios.filter((s) => s.estadoCuota === "al_dia" && s.cuotaVenceEl <= sumarDias(hoy, 7)).length;
  const morosidad = socios.length ? Math.round((vencidas / socios.length) * 100) : 0;
  const montoPendiente = pagos.reduce((t, p) => t + p.monto, 0);
  const proximasReservas = reservas.filter((r) => r.fecha >= hoy && r.estado !== "rechazada").slice(0, 4);
  const reservasPendientes = reservas.filter((r) => r.fecha >= hoy && r.estado === "pendiente").length;
  const proximoPartido = fixture.find((p) => p.fecha >= hoy);

  return (
    <div className="flex flex-col gap-10">
      <p className="-mt-4 text-sm text-muted">
        Hola, <span className="font-semibold text-ink">{sesion.nombre}</span>.
      </p>

      <section aria-label="Métricas del club" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Socios" value={String(socios.length)} icon={Users} detalle={`${socios.length - vencidas} con la cuota al día`} />
        <StatCard title="Morosidad" value={`${morosidad}%`} icon={CircleAlert} detalle={`${vencidas} vencidas · ${porVencer} vencen esta semana`} />
        <StatCard title="Pagos para aprobar" value={formatearPesos(montoPendiente)} icon={Wallet} detalle={`${pagos.length} comprobantes`} />
        <StatCard title="Reservas del quincho" value={String(reservasPendientes)} icon={CalendarCheck} detalle="pendientes de confirmar" />
      </section>

      <div className="grid grid-cols-1 gap-10 xl:grid-cols-5">
        <section aria-labelledby="pagos-titulo" className="xl:col-span-3">
          <div className="mb-4 flex items-center gap-3">
            <h2 id="pagos-titulo" className="font-display text-2xl font-black tracking-wide text-ink uppercase">
              Pagos para aprobar
            </h2>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-sm font-semibold text-neutral-300">{pagos.length}</span>
          </div>
          {pagos.length === 0 ? (
            <Vacio>No hay comprobantes esperando aprobación. 🎉</Vacio>
          ) : (
            <ul className="flex flex-col gap-3">
              {pagos.map((p) => (
                <li
                  key={p.id}
                  className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5 transition-colors hover:border-white/20 sm:flex-row sm:items-center xl:flex-col xl:items-stretch 2xl:flex-row 2xl:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/5 font-display text-lg font-black text-neutral-300">
                      {iniciales(p.socioNombre)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-ink">{p.socioNombre}</h3>
                      <p className="text-sm text-muted">
                        {fechaCorta(p.fecha)} · {p.meses === 1 ? "1 mes" : `${p.meses} meses`}
                        {p.medio ? ` · ${p.medio}` : ""}
                      </p>
                      {p.referencia && <p className="truncate text-xs text-muted">Ref.: {p.referencia}</p>}
                    </div>
                    <p className="font-display text-2xl font-black text-ink">{formatearPesos(p.monto)}</p>
                  </div>
                  <div className="flex shrink-0 justify-end gap-2">
                    <BotonAccion accion={rechazarPago.bind(null, p.id)} icono={<X aria-hidden />} variante="fantasma" confirmar="¿Rechazar?">
                      Rechazar
                    </BotonAccion>
                    <BotonAccion accion={aprobarPago.bind(null, p.id)} icono={<Check aria-hidden />} variante="primario">
                      Aprobar
                    </BotonAccion>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="flex flex-col gap-10 xl:col-span-2">
          <section aria-labelledby="reservas-titulo">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="reservas-titulo" className="font-display text-2xl font-black tracking-wide text-ink uppercase">
                Próximas reservas
              </h2>
              <Link href="/admin/quincho" className="-my-2 inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-semibold text-gold hover:text-gold-bright">
                Ver todas <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
            {proximasReservas.length === 0 ? (
              <Vacio>Sin reservas próximas.</Vacio>
            ) : (
              <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
                {proximasReservas.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{r.socioNombre}</p>
                      <p className="text-sm text-muted">
                        {fechaCorta(r.fecha)} · {r.turno} · {r.personas} personas
                      </p>
                    </div>
                    <Insignia tono={r.estado === "confirmada" ? "ok" : "alerta"}>
                      {r.estado === "confirmada" ? "Confirmada" : "Pendiente"}
                    </Insignia>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="atajos-titulo">
            <h2 id="atajos-titulo" className="mb-4 font-display text-2xl font-black tracking-wide text-ink uppercase">
              Atajos
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <Atajo href="/admin/novedades" icono={Newspaper} titulo="Publicar novedad" />
              <Atajo
                href="/admin/tienda"
                icono={ShoppingBag}
                titulo="Pedidos de la tienda"
                detalle={pedidosNuevos ? `${pedidosNuevos} para preparar` : "Sin pedidos nuevos"}
              />
              <Atajo href="/admin/menciones" icono={Award} titulo="Dar una mención" />
              <Atajo
                href="/admin/fixture"
                icono={Trophy}
                titulo="Cargar fecha"
                detalle={proximoPartido ? `Próxima: ${fechaCorta(proximoPartido.fecha)}` : undefined}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Atajo({ href, icono: Icono, titulo, detalle }: { href: string; icono: typeof Users; titulo: string; detalle?: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-card border border-line bg-surface p-4 transition-colors hover:border-gold/40"
    >
      <span className="flex size-10 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
        <Icono size={18} aria-hidden />
      </span>
      <span>
        <span className="block font-semibold text-ink group-hover:text-gold">{titulo}</span>
        {detalle && <span className="block text-xs text-muted">{detalle}</span>}
      </span>
    </Link>
  );
}
