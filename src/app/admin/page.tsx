import Link from "next/link";
import { ArrowLeft, CircleAlert, FileText, Check, Users, Wallet } from "lucide-react";
import Escudo from "@/components/Escudo";
import FondoClub from "@/components/FondoClub";
import StatCard from "@/components/admin/StatCard";

const pagosPendientes = [
  { socio: "Juan Pérez", monto: "$45.000", fecha: "30/10/2026" },
  { socio: "Camila Rodríguez", monto: "$45.000", fecha: "29/10/2026" },
  { socio: "Tomás Gómez", monto: "$90.000", fecha: "27/10/2026" },
];

const iniciales = (nombre: string) =>
  nombre
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

export default function AdminDashboard() {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    <div className="relative isolate">
      <FondoClub />

      {/* pb-28: el dock flotante (BottomNav, desde layout.tsx) no tapa el último contenido */}
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-28 md:px-8">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Escudo size={36} className="size-9 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                Administración
              </p>
              <h1 className="truncate font-display text-3xl font-black text-white uppercase md:text-4xl">
                Panel Directivo
              </h1>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-gold"
          >
            <ArrowLeft size={16} aria-hidden />
            <span className="hidden sm:inline">Volver a la web</span>
            <span className="sm:hidden">Web</span>
          </Link>
        </header>

        <section aria-label="Métricas del club" className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatCard title="Socios Activos" value="342" icon={Users} trend={2.4} />
          <StatCard title="Morosidad" value="12%" icon={CircleAlert} trend={-3} invertTrend />
          <StatCard title="Recaudación Mensual" value="$1.2M" icon={Wallet} trend={8.5} />
        </section>

        <section aria-labelledby="pagos-titulo" className="mt-10">
          <div className="mb-4 flex items-center gap-3">
            <h2
              id="pagos-titulo"
              className="font-display text-2xl font-black tracking-wide text-white uppercase"
            >
              Pagos Pendientes de Aprobación
            </h2>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-sm font-semibold text-neutral-300">
              {pagosPendientes.length}
            </span>
          </div>

          <ul className="flex flex-col gap-3">
            {pagosPendientes.map(({ socio, monto, fecha }) => (
              <li
                key={socio}
                className="rounded-3xl border border-white/10 bg-surface p-5 transition-colors hover:border-white/20 md:flex md:items-center md:justify-between md:gap-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/5 font-display text-lg font-black text-neutral-300"
                  >
                    {iniciales(socio)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-white">{socio}</h3>
                    <p className="text-sm text-neutral-400">{fecha}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 md:ml-6 md:flex-row md:items-center md:gap-4">
                    <p className="font-display text-2xl font-black text-white">{monto}</p>
                    <span className="rounded-full border border-gold/30 bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold">
                      Pendiente
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid shrink-0 grid-cols-2 gap-2 md:mt-0 md:flex">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-white/10 motion-safe:active:scale-95"
                  >
                    <FileText size={16} aria-hidden />
                    Ver Comprobante
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-black transition-all hover:bg-gold-bright motion-safe:active:scale-95"
                  >
                    <Check size={16} strokeWidth={3} aria-hidden />
                    Aprobar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
