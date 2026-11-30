import { CircleAlert, Users, Wallet } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import AdminNav from "@/components/layout/AdminNav";

const pagosPendientes = [
  { socio: "Juan Pérez", monto: "$45.000", fecha: "30/10/2026" },
  { socio: "Camila Rodríguez", monto: "$45.000", fecha: "29/10/2026" },
  { socio: "Tomás Gómez", monto: "$90.000", fecha: "27/10/2026" },
];

export default function AdminDashboard() {
  return (
    <>
      <header className="p-4 pb-0">
        <h1 className="text-xl font-bold">Panel Directivo - Club OS</h1>
      </header>

      <main className="flex flex-col gap-6 p-4 pb-28">
        <section aria-label="Métricas del club" className="grid gap-4">
          <StatCard
            title="Socios Activos"
            value="342"
            icon={Users}
            trend={2.4}
          />
          <StatCard
            title="Morosidad"
            value="12%"
            icon={CircleAlert}
            trend={-3}
          />
          <StatCard
            title="Recaudación Mensual"
            value="$1.2M"
            icon={Wallet}
            trend={8.5}
          />
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold">
            Pagos Pendientes de Aprobación
          </h2>
          <ul className="flex flex-col gap-4">
            {pagosPendientes.map(({ socio, monto, fecha }) => (
              <li key={socio} className="rounded-3xl bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold">{socio}</h3>
                    <p className="text-sm text-gray-500">{fecha}</p>
                  </div>
                  <p className="font-bold">{monto}</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className="rounded-2xl bg-gray-100 px-3 py-2 text-sm font-semibold transition-colors active:bg-gray-200"
                  >
                    Ver Comprobante
                  </button>
                  <button
                    type="button"
                    className="rounded-2xl bg-black px-3 py-2 text-sm font-semibold text-yellow-500 transition-transform active:scale-95"
                  >
                    Aprobar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <AdminNav />
    </>
  );
}
