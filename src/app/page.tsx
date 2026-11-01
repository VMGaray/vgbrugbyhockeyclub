import { Banknote, HeartPulse, ShoppingCart, Trophy } from "lucide-react";
import BottomNav from "@/components/layout/BottomNav";
import DigitalCredential from "@/components/socio/DigitalCredential";

const accesosRapidos = [
  { label: "Pagar Cuota", icon: Banknote },
  { label: "Subir Apto Médico", icon: HeartPulse },
  { label: "Fixture y Tercer Tiempo", icon: Trophy },
  { label: "Tienda del Club", icon: ShoppingCart },
];

export default function Home() {
  return (
    <>
      <main className="flex flex-col gap-6 p-4 pb-28">
        <h1 className="text-xl font-bold">Club OS</h1>

        <DigitalCredential
          nombre="Sofía Martínez"
          deporte="Hockey Femenino"
          categoria="Primera"
        />

        <section>
          <h2 className="mb-3 text-lg font-bold">Accesos Rápidos</h2>
          <div className="grid grid-cols-2 gap-4">
            {accesosRapidos.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                className="flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl bg-white p-4 text-center text-sm font-semibold shadow-sm transition-transform active:scale-95"
              >
                <Icon size={36} className="text-yellow-600" aria-hidden />
                {label}
              </button>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </>
  );
}
