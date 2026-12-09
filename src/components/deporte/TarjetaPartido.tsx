import { Clock, Home, MapPin, Plane } from "lucide-react";
import { formatearFecha, leerResultado, type Partido } from "@/lib/club";

const estilos = {
  ganado: { texto: "Ganado", clase: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" },
  perdido: { texto: "Perdido", clase: "border-crimson/40 bg-crimson/15 text-red-300" },
  empatado: { texto: "Empate", clase: "border-line bg-white/5 text-neutral-300" },
} as const;

/** Un partido del fixture: próximo (local/visitante) o jugado (resultado). */
export default function TarjetaPartido({ partido: p }: { partido: Partido }) {
  const f = formatearFecha(p.fecha);
  const local = p.condicion === "Local";
  const r = leerResultado(p.resultado);

  return (
    <article className="flex items-center gap-4 rounded-card border border-line bg-surface p-4 md:gap-6 md:p-5">
      <time dateTime={p.fecha} className="flex w-16 shrink-0 flex-col items-center rounded-2xl bg-surface-2 py-2 md:w-20">
        <span className="font-display text-3xl leading-none font-black text-ink md:text-4xl">{f.dia}</span>
        <span className="text-xs font-semibold tracking-wider text-gold uppercase">{f.mes}</span>
      </time>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-wider text-muted uppercase">
          {p.categoria} · {p.condicion}
        </p>
        <p className="line-clamp-2 text-lg leading-snug font-bold text-ink md:text-xl">
          VGB <span className="text-muted">vs</span> {p.rival}
        </p>
        {!p.resultado && (p.hora || p.lugar) && (
          <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {p.hora && (
              <span className="flex items-center gap-1">
                <Clock size={14} aria-hidden /> {p.hora} hs
              </span>
            )}
            {p.lugar && (
              <span className="flex items-center gap-1">
                <MapPin size={14} aria-hidden /> {p.lugar}
              </span>
            )}
          </p>
        )}
      </div>

      {p.resultado ? (
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="font-display text-2xl leading-none font-black text-gold md:text-3xl">
            {r ? (
              <>
                {r.vgb} <span className="text-muted">-</span> {r.rival}
                <span className="sr-only"> (VGB primero)</span>
              </>
            ) : (
              p.resultado
            )}
          </span>
          {r && (
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${estilos[r.estado].clase}`}>
              {estilos[r.estado].texto}
            </span>
          )}
        </div>
      ) : (
        <span
          className={`hidden shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold sm:inline-flex ${
            local ? "bg-gold/15 text-gold" : "bg-white/10 text-neutral-200"
          }`}
          aria-hidden
        >
          {local ? <Home size={14} /> : <Plane size={14} />}
          {p.condicion}
        </span>
      )}
    </article>
  );
}
