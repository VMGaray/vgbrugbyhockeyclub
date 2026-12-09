"use client";

import { startTransition, useActionState, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarCheck, ChevronLeft, ChevronRight, CircleCheck, Moon, Sun } from "lucide-react";
import { pedirReserva } from "@/app/socio/acciones";
import type { Resultado } from "@/app/admin/acciones";
import { estiloBoton } from "@/components/admin/Botones";
import { Campo } from "@/components/admin/Campos";
import { PERSONAS_MAXIMAS, TURNOS, type EstadoTurno, type Ocupacion } from "@/lib/datos/quincho";
import type { TurnoQuincho } from "@/lib/datos/tipos";
import { formatearFecha } from "@/lib/club";

const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

const iconoTurno: Record<TurnoQuincho, typeof Sun> = { Mediodía: Sun, Noche: Moon };

const textoEstado: Record<EstadoTurno, string> = {
  libre: "Libre",
  consultado: "Con consultas",
  ocupado: "Reservado",
  mia: "Tu reserva",
};
const colorPunto: Record<EstadoTurno, string> = {
  libre: "bg-emerald-400",
  consultado: "bg-gold",
  ocupado: "bg-crimson",
  mia: "bg-sky-400",
};

/** Días de un mes (AAAA-MM) con huecos al principio para que arranque en lunes. Sin Date local: igual en servidor y cliente. */
function grillaMes(anio: number, mes: number) {
  const primero = new Date(Date.UTC(anio, mes, 1)).getUTCDay(); // 0 = domingo
  const huecos = (primero + 6) % 7;
  const total = new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();
  const iso = (d: number) => `${anio}-${String(mes + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  return [...Array.from({ length: huecos }, () => null), ...Array.from({ length: total }, (_, i) => iso(i + 1))];
}

type Props = { ocupacion: Ocupacion; hoy: string; maximo: string };

export default function CalendarioQuincho({ ocupacion, hoy, maximo }: Props) {
  const reducir = useReducedMotion();
  const [anioHoy, mesHoy] = hoy.split("-").map(Number);
  const [offset, setOffset] = useState(0);
  const [fecha, setFecha] = useState<string | null>(null);
  const [turno, setTurno] = useState<TurnoQuincho | null>(null);
  const [enviado, setEnviado] = useState<string | null>(null);

  const base = new Date(Date.UTC(anioHoy, mesHoy - 1 + offset, 1));
  const anio = base.getUTCFullYear();
  const mes = base.getUTCMonth();
  const dias = grillaMes(anio, mes);
  const mesMaximo = maximo.slice(0, 7);
  const hayAnterior = offset > 0;
  const haySiguiente = `${anio}-${String(mes + 1).padStart(2, "0")}` < mesMaximo;

  const estado = (f: string, t: TurnoQuincho): EstadoTurno => ocupacion[f]?.[t] ?? "libre";
  const habilitado = (f: string) => f > hoy && f <= maximo;

  const [resultado, enviar, pendiente] = useActionState<Resultado, FormData>(async (previo, fd) => {
    const r = await pedirReserva(previo, fd);
    if (r.ok) {
      setEnviado(`${formatearFecha(String(fd.get("fecha"))).corta} · ${fd.get("turno")}`);
      setFecha(null);
      setTurno(null);
    }
    return r;
  }, {});

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      {/* Calendario */}
      <div className="rounded-card border border-line bg-surface p-4 md:p-6 lg:col-span-3">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setOffset((o) => o - 1)}
            disabled={!hayAnterior}
            aria-label="Mes anterior"
            className="rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink disabled:opacity-30"
          >
            <ChevronLeft size={20} aria-hidden />
          </button>
          <h2 aria-live="polite" className="font-display text-2xl font-black text-ink uppercase">
            {MESES[mes]} <span className="text-muted">{anio}</span>
          </h2>
          <button
            type="button"
            onClick={() => setOffset((o) => o + 1)}
            disabled={!haySiguiente}
            aria-label="Mes siguiente"
            className="rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink disabled:opacity-30"
          >
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center" role="group" aria-label={`Disponibilidad de ${MESES[mes]} ${anio}`}>
          {DIAS_SEMANA.map((d) => (
            <div key={d} aria-hidden className="pb-2 text-[11px] font-semibold tracking-wider text-muted uppercase">
              {d}
            </div>
          ))}
          {dias.map((f, i) => {
            if (!f) return <div key={`h${i}`} aria-hidden />;
            const activo = habilitado(f);
            const elegido = f === fecha;
            const estados = TURNOS.map((t) => estado(f, t));
            const completo = estados.every((e) => e === "ocupado");
            return (
              <button
                key={f}
                type="button"
                disabled={!activo}
                aria-pressed={elegido}
                aria-label={`${formatearFecha(f).corta}: ${TURNOS.map((t, k) => `${t} ${textoEstado[estados[k]].toLowerCase()}`).join(", ")}`}
                onClick={() => {
                  setFecha(f);
                  setTurno(null);
                  setEnviado(null);
                }}
                className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-xl text-sm font-semibold transition-all ${
                  elegido
                    ? "bg-gold text-black shadow-glow-gold"
                    : activo
                      ? completo
                        ? "text-neutral-400 line-through decoration-neutral-500 hover:bg-white/5"
                        : "text-ink hover:bg-white/10"
                      : "text-neutral-700"
                } ${f === hoy ? "ring-1 ring-gold/50" : ""}`}
              >
                {Number(f.slice(8))}
                {activo && (
                  <span className="flex gap-0.5" aria-hidden>
                    {estados.map((e, k) => (
                      <span key={k} className={`size-1.5 rounded-full ${elegido ? "bg-black/60" : colorPunto[e]}`} />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-xs text-muted" aria-label="Referencias">
          {(Object.keys(textoEstado) as EstadoTurno[]).map((e) => (
            <li key={e} className="flex items-center gap-1.5">
              <span className={`size-2 rounded-full ${colorPunto[e]}`} aria-hidden /> {textoEstado[e]}
            </li>
          ))}
          <li className="text-muted">Punto izquierdo: mediodía · derecho: noche</li>
        </ul>
      </div>

      {/* Turno y formulario */}
      <div className="flex flex-col gap-4 lg:col-span-2">
        <AnimatePresence mode="wait" initial={false}>
          {enviado ? (
            <motion.div
              key="ok"
              initial={reducir ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducir ? undefined : { opacity: 0 }}
              role="status"
              className="flex flex-col items-center gap-3 rounded-card border border-emerald-400/30 bg-emerald-400/10 p-6 text-center"
            >
              <CircleCheck size={40} aria-hidden className="text-emerald-300" />
              <p className="font-display text-2xl font-black text-ink uppercase">¡Pedido enviado!</p>
              <p className="text-sm text-neutral-300">
                {enviado}. La comisión lo confirma y te avisamos acá en &quot;Mis reservas&quot;.
              </p>
            </motion.div>
          ) : !fecha ? (
            <motion.div
              key="vacio"
              initial={reducir ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducir ? undefined : { opacity: 0 }}
              className="flex flex-col items-center gap-3 rounded-card border border-dashed border-line p-8 text-center"
            >
              <CalendarCheck size={36} aria-hidden className="text-gold" />
              <p className="font-semibold text-ink">Elegí un día en el calendario</p>
              <p className="text-sm text-muted">Los puntos verdes son turnos libres. Se reserva con un día de anticipación como mínimo.</p>
            </motion.div>
          ) : (
            <motion.form
              key={fecha}
              initial={reducir ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducir ? undefined : { opacity: 0 }}
              onSubmit={(e) => {
                e.preventDefault();
                const datos = new FormData(e.currentTarget);
                startTransition(() => enviar(datos));
              }}
              className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5"
            >
              <p className="font-display text-3xl font-black text-ink uppercase">{formatearFecha(fecha).corta}</p>
              <input type="hidden" name="fecha" value={fecha} />
              <fieldset className="grid grid-cols-2 gap-3">
                <legend className="mb-2 text-sm font-semibold text-neutral-200">Turno</legend>
                {TURNOS.map((t) => {
                  const e = estado(fecha, t);
                  const bloqueado = e === "ocupado" || e === "mia";
                  const Icono = iconoTurno[t];
                  return (
                    <label
                      key={t}
                      className={`relative flex cursor-pointer flex-col gap-2 rounded-2xl border p-4 transition-colors has-checked:border-gold has-checked:bg-gold/10 has-focus-visible:outline-2 has-focus-visible:outline-gold ${
                        bloqueado ? "cursor-not-allowed border-line opacity-50" : "border-line hover:border-white/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="turno"
                        value={t}
                        required
                        disabled={bloqueado}
                        checked={turno === t}
                        onChange={() => setTurno(t)}
                        className="sr-only"
                      />
                      <Icono size={20} aria-hidden className="text-gold" />
                      <span className="font-bold text-ink">{t}</span>
                      <span className="flex items-center gap-1.5 text-xs text-muted">
                        <span className={`size-2 rounded-full ${colorPunto[e]}`} aria-hidden /> {textoEstado[e]}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
              {turno && estado(fecha, turno) === "consultado" && (
                <p className="rounded-2xl bg-gold/10 px-4 py-3 text-xs text-gold">
                  Otro socio también consultó este turno. Podés pedirlo igual: la comisión decide por orden de pedido.
                </p>
              )}
              <div className="grid grid-cols-2 gap-3">
                <Campo etiqueta="Personas" name="personas" type="number" required min={1} max={PERSONAS_MAXIMAS} defaultValue={20} />
                <Campo etiqueta="Motivo" name="motivo" maxLength={80} placeholder="Cumpleaños…" />
              </div>
              {resultado.error && (
                <p role="alert" className="rounded-2xl border border-crimson/30 bg-crimson/10 px-4 py-3 text-sm font-medium text-crimson-bright">
                  {resultado.error}
                </p>
              )}
              <button type="submit" disabled={pendiente || !turno} className={estiloBoton("primario")}>
                <CalendarCheck size={16} aria-hidden />
                {pendiente ? "Enviando…" : "Pedir reserva"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
