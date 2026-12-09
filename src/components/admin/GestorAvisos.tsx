"use client";

import { useState } from "react";
import { Award, BadgeCheck, CalendarDays, CreditCard, HeartPulse, Send, ShoppingBag, Trash2, type LucideIcon } from "lucide-react";
import type { ComunicadoAdmin, DestinoAviso } from "@/lib/datos/tipos";
import { borrarComunicado, enviarComunicado } from "@/app/admin/acciones";
import { haceCuanto } from "@/lib/datos/avisos";
import { BotonAccion, estiloBoton } from "./Botones";
import { AreaTexto, Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type SocioOpcion = { id: string; nombre: string; deporte: "Rugby" | "Hockey" };
type Props = { comunicados: ComunicadoAdmin[]; socios: SocioOpcion[] };

const DESTINOS = [
  { valor: "todos", texto: "Todos los socios" },
  { valor: "Rugby", texto: "Socios de Rugby" },
  { valor: "Hockey", texto: "Socios de Hockey" },
  { valor: "socio", texto: "Un socio en particular" },
];

/** Secciones del portal a las que puede llevar el botón "Ver más" del aviso. */
const SECCIONES = ["/socio", "/socio/cuota", "/socio/quincho", "/socio/tienda", "/socio/perfil", "/#fixture", "/galeria", "/rugby", "/hockey"];

const AUTOMATICOS: { icono: LucideIcon; texto: string }[] = [
  { icono: CreditCard, texto: "Cuota por vencer (10 días antes) y vencida" },
  { icono: BadgeCheck, texto: "Pago acreditado o rechazado" },
  { icono: CalendarDays, texto: "Reserva del quincho confirmada o rechazada" },
  { icono: ShoppingBag, texto: "Pedido de la tienda listo o cancelado" },
  { icono: Award, texto: "Nueva mención o premio" },
  { icono: HeartPulse, texto: "Apto médico por vencer (30 días antes) y vencido" },
];

function textoDestino(d: DestinoAviso) {
  if (d.tipo === "todos") return "Todos";
  if (d.tipo === "deporte") return d.deporte;
  return d.socioNombre;
}

export default function GestorAvisos({ comunicados, socios }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [destino, setDestino] = useState("todos");

  const alcance =
    destino === "todos" ? socios.length
    : destino === "socio" ? 1
    : socios.filter((s) => s.deporte === destino).length;

  return (
    <>
      <div className="mb-6 flex justify-end">
        <button
          type="button"
          onClick={() => {
            setDestino("todos");
            setAbierto(true);
          }}
          className={estiloBoton("primario")}
        >
          <Send size={16} aria-hidden /> Nuevo comunicado
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <section aria-labelledby="titulo-enviados" className="xl:col-span-8">
          <h2 id="titulo-enviados" className="mb-4 font-display text-2xl font-black tracking-wide text-ink uppercase">
            Comunicados enviados
          </h2>
          {comunicados.length === 0 ? (
            <Vacio>Todavía no mandaste comunicados.</Vacio>
          ) : (
            <ul className="flex flex-col gap-3">
              {comunicados.map((c) => {
                const porcentaje = c.destinatarios ? Math.round((c.leidos / c.destinatarios) * 100) : 0;
                return (
                  <li key={c.id} className="flex flex-wrap gap-4 rounded-card border border-line bg-surface p-4 md:flex-nowrap md:p-5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Insignia tono="neutro">Para: {textoDestino(c.destino)}</Insignia>
                        {c.importante && <Insignia tono="peligro">Importante</Insignia>}
                        <span className="text-xs text-muted">{haceCuanto(c.fecha)}</span>
                      </div>
                      <p className="mt-2 font-bold text-ink">{c.titulo}</p>
                      <p className="mt-0.5 line-clamp-2 text-sm text-muted">{c.mensaje}</p>
                      <div className="mt-3 flex items-center gap-3">
                        <div
                          role="meter"
                          aria-valuemin={0}
                          aria-valuemax={c.destinatarios}
                          aria-valuenow={c.leidos}
                          aria-label={`Leído por ${c.leidos} de ${c.destinatarios} socios`}
                          className="h-1.5 w-32 overflow-hidden rounded-full bg-white/10"
                        >
                          <div className="h-full rounded-full bg-gold" style={{ width: `${porcentaje}%` }} />
                        </div>
                        <span className="text-xs text-muted" aria-hidden>
                          Leído por {c.leidos} de {c.destinatarios}
                        </span>
                      </div>
                    </div>
                    <div className="ml-auto self-start">
                      <BotonAccion
                        accion={borrarComunicado.bind(null, c.id)}
                        icono={<Trash2 aria-hidden />}
                        variante="fantasma"
                        chico
                        confirmar="¿Borrar para todos?"
                        etiqueta={`Borrar ${c.titulo}`}
                      >
                        <span className="sr-only">Borrar</span>
                      </BotonAccion>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <aside aria-labelledby="titulo-automaticos" className="xl:col-span-4">
          <div className="rounded-card border border-line bg-surface/70 p-5">
            <h2 id="titulo-automaticos" className="font-display text-xl font-black tracking-wide text-ink uppercase">
              Avisos automáticos
            </h2>
            <p className="mt-1 text-sm text-muted">No hace falta escribirlos: le llegan solos a cada socio cuando pasa esto.</p>
            <ul className="mt-4 flex flex-col gap-3">
              {AUTOMATICOS.map(({ icono: Icono, texto }) => (
                <li key={texto} className="flex items-start gap-3 text-sm text-neutral-200">
                  <Icono size={18} aria-hidden className="mt-0.5 shrink-0 text-gold" />
                  {texto}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Por ahora se ven solo dentro del portal (sin email ni notificación al celular).</p>
          </div>
        </aside>
      </div>

      <FormularioDialogo titulo="Nuevo comunicado" abierto={abierto} onCerrar={() => setAbierto(false)} accion={enviarComunicado} textoGuardar="Enviar">
        <Selector
          etiqueta="¿A quién le llega?"
          name="destino"
          required
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
          opciones={DESTINOS}
          ayuda={`Le va a llegar a ${alcance} ${alcance === 1 ? "socio" : "socios"}.`}
        />
        {destino === "socio" && (
          <Selector
            etiqueta="Socio"
            name="socioId"
            required
            opciones={socios.map((s) => ({ valor: s.id, texto: `${s.nombre} · ${s.deporte}` }))}
          />
        )}
        <Campo etiqueta="Título" name="titulo" required minLength={4} maxLength={80} placeholder="Cena de fin de año" />
        <AreaTexto etiqueta="Mensaje" name="mensaje" required minLength={10} maxLength={500} rows={4} placeholder="Día, hora, lugar y lo que haga falta saber." />
        <Campo
          etiqueta="Link del botón “Ver más” (opcional)"
          name="enlace"
          list="secciones-portal"
          placeholder="/socio/quincho"
          ayuda="Una sección de la web (empieza con /) o un link externo que empiece con https://"
        />
        <datalist id="secciones-portal">
          {SECCIONES.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-200">
          <input type="checkbox" name="importante" className="size-5 accent-gold" />
          Importante (se destaca en el inicio del portal hasta que lo lean)
        </label>
      </FormularioDialogo>
    </>
  );
}
