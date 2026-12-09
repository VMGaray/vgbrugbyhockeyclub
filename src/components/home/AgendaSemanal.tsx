"use client";

import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Tabs from "@/components/ui/Tabs";
import Reveal from "@/components/Reveal";
import type { Deporte } from "@/lib/club";

const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"] as const;
type Dia = (typeof DIAS)[number];

type Turno = { deporte: string; categoria: string; edad?: string; hora: string; lugar?: string };

/** "Martes y jueves" / "Sábados" → ["Martes", "Jueves"] / ["Sábado"]. */
function diasDe(texto: string): Dia[] {
  return texto
    .split(/,| y /)
    .map((t) => t.trim().toLowerCase())
    // Acepta singular y plural: "sábado"/"sábados", "martes".
    .map((t) => DIAS.find((d) => t === d.toLowerCase() || t === `${d.toLowerCase()}s`))
    .filter((d): d is Dia => Boolean(d));
}

/** Arma la grilla semanal a partir de los mismos datos que las tarjetas de deportes. */
function armarAgenda(deportes: Deporte[]) {
  const agenda = Object.fromEntries(DIAS.map((d) => [d, [] as Turno[]])) as Record<Dia, Turno[]>;
  for (const d of deportes)
    for (const c of d.categorias)
      for (const h of c.horarios)
        for (const dia of diasDe(h.dias))
          agenda[dia].push({ deporte: d.nombre, categoria: c.nombre, edad: c.edad, hora: h.hora, lugar: h.lugar });
  for (const dia of DIAS) agenda[dia].sort((a, b) => a.hora.localeCompare(b.hora));
  return { agenda, diasConActividad: DIAS.filter((d) => agenda[d].length > 0) };
}

const colorDeporte: Record<string, string> = {
  Rugby: "border-l-crimson",
  Hockey: "border-l-gold",
};

export default function AgendaSemanal({ deportes }: { deportes: Deporte[] }) {
  const filtros = useMemo(() => ["Todos", ...deportes.map((d) => d.nombre)], [deportes]);
  const { agenda, diasConActividad } = useMemo(() => armarAgenda(deportes), [deportes]);
  const [filtro, setFiltro] = useState("Todos");

  return (
    <section id="horarios" aria-labelledby="horarios-titulo" className="section-club">
      <div className="container-club">
        <SectionHeader
          id="horarios-titulo"
          eyebrow="Horarios"
          titulo="Agenda semanal"
          descripcion="Todos los entrenamientos de la semana en un vistazo. Filtrá por deporte."
        />

        <Tabs opciones={filtros} valor={filtro} onChange={setFiltro} etiqueta="Filtrar por deporte">
          {(panelId, tabId) => (
            <Reveal>
              <div
                id={panelId}
                role="tabpanel"
                aria-labelledby={tabId}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {diasConActividad.map((dia) => {
                  const turnos = agenda[dia].filter((t) => filtro === "Todos" || t.deporte === filtro);
                  return (
                    <div
                      key={dia}
                      className={`rounded-card border border-line bg-surface p-5 transition-opacity ${turnos.length ? "" : "opacity-50"}`}
                    >
                      <h3 className="mb-4 font-display text-2xl font-black text-ink uppercase">{dia}</h3>
                      {turnos.length === 0 ? (
                        <p className="text-sm text-muted">Sin entrenamientos de {filtro.toLowerCase()}.</p>
                      ) : (
                        <ul className="flex flex-col gap-3">
                          {turnos.map((t) => (
                            <li
                              key={t.deporte + t.categoria + t.hora + (t.lugar ?? "")}
                              className={`rounded-xl border-l-4 bg-surface-2 py-3 pr-3 pl-4 ${colorDeporte[t.deporte] ?? "border-l-white"}`}
                            >
                              <p className="font-mono text-xs text-gold">{t.hora}</p>
                              <p className="mt-1 font-bold text-ink">
                                {t.deporte} · {t.categoria}
                              </p>
                              {t.edad && <p className="text-xs text-muted">{t.edad}</p>}
                              {t.lugar && (
                                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                                  <MapPin size={12} aria-hidden className="shrink-0" />
                                  {t.lugar}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          )}
        </Tabs>
      </div>
    </section>
  );
}
