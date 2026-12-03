"use client";

import { motion, useReducedMotion } from "motion/react";
import { Banknote, ChevronRight, HeartPulse, ShoppingCart, Trophy } from "lucide-react";

const accesos = [
  { label: "Pagar Cuota", detalle: "Transferencia / Alias", icon: Banknote },
  { label: "Subir Apto Médico", detalle: "EMMAC vigente", icon: HeartPulse },
  { label: "Fixture y Tercer Tiempo", detalle: "Próximo partido", icon: Trophy },
  { label: "Tienda del Club", detalle: "Indumentaria oficial", icon: ShoppingCart },
];

export default function AccesosRapidos() {
  const reducirMovimiento = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {accesos.map(({ label, detalle, icon: Icon }) => (
        <motion.button
          key={label}
          type="button"
          whileTap={reducirMovimiento ? undefined : { scale: 0.97 }}
          className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-surface p-5 text-left transition-colors duration-300 hover:border-gold/50"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
            <Icon size={22} aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-white">{label}</span>
            <span className="block text-sm text-neutral-400">{detalle}</span>
          </span>
          <ChevronRight
            size={18}
            aria-hidden
            className="shrink-0 text-neutral-500 transition-all group-hover:text-gold motion-safe:group-hover:translate-x-0.5"
          />
        </motion.button>
      ))}
    </div>
  );
}
