import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
  /** Variación en %, si se conoce. */
  trend?: number;
  /** Texto chico debajo del valor (p. ej. "de 14 socios"). */
  detalle?: string;
  /**
   * Para métricas donde bajar es bueno (p. ej. Morosidad):
   * una tendencia negativa se muestra en verde y una positiva en rojo.
   */
  invertTrend?: boolean;
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  detalle,
  invertTrend = false,
}: StatCardProps) {
  const sube = (trend ?? 0) >= 0;
  const esBueno = invertTrend ? !sube : sube;
  const TrendIcon = sube ? TrendingUp : TrendingDown;

  return (
    <article className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-2xl border border-gold/20 bg-gold/10 p-3 text-gold">
          <Icon size={22} aria-hidden />
        </div>
        {trend !== undefined && (
        <p
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold ${
            esBueno ? "bg-emerald-400/10 text-emerald-400" : "bg-red-400/10 text-red-400"
          }`}
        >
          <TrendIcon size={16} aria-hidden />
          {trend.toLocaleString("es-AR", { signDisplay: "always" })}%
          <span className="sr-only">{esBueno ? " (favorable)" : " (desfavorable)"}</span>
        </p>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-medium text-neutral-400">{title}</h3>
        <p className="font-display text-3xl font-black tracking-tight text-white">{value}</p>
        {detalle && <p className="mt-0.5 text-xs text-muted">{detalle}</p>}
      </div>
    </article>
  );
}
