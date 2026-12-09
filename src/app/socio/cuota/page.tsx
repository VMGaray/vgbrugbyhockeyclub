import type { Metadata } from "next";
import { Suspense } from "react";
import { Banknote, CalendarClock, Clock, Receipt } from "lucide-react";
import { AvisoCuota, TituloPortal, TituloSeccion } from "@/components/socio/Bloques";
import InformarPago from "@/components/socio/InformarPago";
import CopiarTexto from "@/components/socio/CopiarTexto";
import { Esqueleto, Insignia, Vacio } from "@/components/admin/Encabezado";
import { CUOTA_MENSUAL, DATOS_TRANSFERENCIA } from "@/lib/club";
import { exigirSocioPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";
import { cuandoRelativo, situacionCuota } from "@/lib/datos/cuota";
import { fechaCorta, formatearPesos } from "@/lib/formato";

export const metadata: Metadata = { title: "Mi cuota" };

export default function CuotaPage() {
  return (
    <>
      <TituloPortal eyebrow="Cuota social" titulo="Mi cuota" descripcion="Estado, vencimiento e historial de pagos." />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  const sesion = await exigirSocioPagina();
  const [socio, pagos, pendientes] = await Promise.all([
    repo.obtenerUsuario(sesion.id),
    repo.listarPagos(sesion.id),
    repo.listarPagosPendientes(sesion.id),
  ]);
  if (!socio) return <Vacio>No encontramos tu ficha de socio.</Vacio>;

  const hoy = hoyISO();
  const cuota = situacionCuota(socio.cuotaVenceEl, hoy);
  const anio = hoy.slice(0, 4);
  const pagadoEsteAnio = pagos.filter((p) => p.fecha.startsWith(anio)).reduce((t, p) => t + p.monto, 0);
  // Barra: cuánto falta del período de 30 días (llena = recién pagada).
  const progreso = Math.max(0, Math.min(100, Math.round((cuota.dias / 30) * 100)));
  const vencida = cuota.estado === "vencida";

  return (
    <div className="flex flex-col gap-10">
      <AvisoCuota situacion={cuota} venceEl={socio.cuotaVenceEl} pagosEnRevision={pendientes.length} conBoton={false} className="" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Estado */}
        <section
          aria-label="Estado de la cuota"
          className={`relative overflow-hidden rounded-card border p-6 md:p-8 lg:col-span-3 ${
            vencida ? "border-crimson/40 bg-crimson/10" : "border-line bg-surface"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Insignia tono={vencida ? "peligro" : cuota.estado === "por_vencer" ? "alerta" : "ok"}>
              {vencida ? "Vencida" : cuota.estado === "por_vencer" ? "Por vencer" : "Al día"}
            </Insignia>
            <p className="text-sm text-muted">Cuota mensual: {formatearPesos(CUOTA_MENSUAL)}</p>
          </div>
          <p className="mt-6 text-sm font-medium text-muted">{vencida ? "Venció el" : "Paga hasta el"}</p>
          <p className="font-display text-5xl leading-none font-black text-ink uppercase md:text-6xl">{fechaCorta(socio.cuotaVenceEl)}</p>
          <p className={`mt-2 font-semibold ${vencida ? "text-crimson-bright" : "text-neutral-300"}`}>
            {vencida ? `Venció ${cuandoRelativo(cuota.dias)} · debés aprox. ${formatearPesos(cuota.deuda)}` : `Vence ${cuandoRelativo(cuota.dias)}`}
          </p>
          {!vencida && (
            <div
              role="progressbar"
              aria-label="Tiempo restante del período pago"
              aria-valuenow={progreso}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-6 h-2 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className={`h-full rounded-full ${cuota.estado === "por_vencer" ? "bg-gold" : "bg-emerald-400"}`}
                style={{ width: `${Math.max(progreso, 4)}%` }}
              />
            </div>
          )}
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
            <div>
              <dt className="text-muted">Último pago</dt>
              <dd className="font-semibold text-ink">{socio.ultimoPago ? fechaCorta(socio.ultimoPago) : "—"}</dd>
            </div>
            <div>
              <dt className="text-muted">Pagado en {anio}</dt>
              <dd className="font-semibold text-ink">{formatearPesos(pagadoEsteAnio)}</dd>
            </div>
          </dl>
        </section>

        {/* Cómo pagar */}
        <section aria-labelledby="pagar-titulo" className="flex flex-col gap-5 rounded-card border border-line bg-surface p-6 lg:col-span-2">
          <h2 id="pagar-titulo" className="flex items-center gap-2 font-display text-2xl font-black text-ink uppercase">
            <Banknote size={22} aria-hidden className="text-gold" /> Cómo pagar
          </h2>
          {DATOS_TRANSFERENCIA.alias || DATOS_TRANSFERENCIA.cbu ? (
            <dl className="flex flex-col gap-3 text-sm">
              {DATOS_TRANSFERENCIA.alias && <DatoCopiable titulo="Alias" valor={DATOS_TRANSFERENCIA.alias} />}
              {DATOS_TRANSFERENCIA.cbu && <DatoCopiable titulo="CBU" valor={DATOS_TRANSFERENCIA.cbu} />}
              <div className="px-1">
                <dt className="sr-only">Titular</dt>
                <dd className="text-muted">Titular: {DATOS_TRANSFERENCIA.titular}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm text-muted">
              Transferí o pagá en efectivo en la secretaría del club. El alias para transferir lo pedís en la secretaría o a tu
              entrenador.
            </p>
          )}
          <ol className="flex list-decimal flex-col gap-1 pl-5 text-sm text-muted marker:text-gold">
            <li>Pagá por transferencia, Mercado Pago o en efectivo.</li>
            <li>Informá el pago con el botón de abajo.</li>
            <li>La comisión lo aprueba y tu carnet se actualiza.</li>
          </ol>
          <div className="mt-auto">
            <InformarPago cuotaMensual={CUOTA_MENSUAL} mesesSugeridos={Math.max(1, cuota.mesesAdeudados)} deshabilitado={pendientes.length >= 3} />
          </div>
        </section>
      </div>

      {pendientes.length > 0 && (
        <section aria-labelledby="revision-titulo">
          <TituloSeccion id="revision-titulo">En revisión</TituloSeccion>
          <ul className="flex flex-col gap-3">
            {pendientes.map((p) => (
              <li key={p.id} className="flex items-center gap-4 rounded-card border border-sky-400/30 bg-sky-400/5 p-4">
                <Clock size={20} aria-hidden className="shrink-0 text-sky-300" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">
                    {p.meses === 1 ? "1 mes" : `${p.meses} meses`} · {p.medio ?? "Pago"}
                  </p>
                  <p className="truncate text-sm text-muted">
                    Informado el {fechaCorta(p.fecha)}
                    {p.referencia ? ` · ${p.referencia}` : ""}
                  </p>
                </div>
                <p className="font-display text-xl font-black text-ink">{formatearPesos(p.monto)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="historial-titulo">
        <TituloSeccion id="historial-titulo">Historial de pagos</TituloSeccion>
        {pagos.length === 0 ? (
          <Vacio>Todavía no hay pagos registrados.</Vacio>
        ) : (
          <ol className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
            {pagos.map((p) => (
              <li key={p.id} className="flex items-center gap-4 p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                  <Receipt size={18} aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">
                    {fechaCorta(p.fecha)} <span className="font-normal text-muted">· {p.medio}</span>
                  </p>
                  <p className="flex items-center gap-1 text-sm text-muted">
                    <CalendarClock size={14} aria-hidden className="shrink-0" />
                    <span className="truncate">
                      {p.meses === 1 ? "1 mes" : `${p.meses} meses`}, cubre hasta el {fechaCorta(p.cubreHasta)}
                    </span>
                  </p>
                </div>
                <p className="font-display text-xl font-black text-ink">{formatearPesos(p.monto)}</p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

function DatoCopiable({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3">
      <div className="min-w-0">
        <dt className="text-muted">{titulo}</dt>
        <dd className="truncate font-mono font-semibold text-ink">{valor}</dd>
      </div>
      <CopiarTexto texto={valor} etiqueta={`Copiar ${titulo}`} />
    </div>
  );
}
