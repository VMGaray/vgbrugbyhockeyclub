"use client";

import { usePathname } from "next/navigation";
import {
  Calendar,
  CreditCard,
  Home,
  Settings,
  User,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type Item = { label: string; icon: LucideIcon; active?: boolean };
type Seccion = { aria: string; items: Item[] };

/** Ítems del dock según la sección. Las rutas públicas no tienen dock. */
const secciones: Record<"socio" | "admin", Seccion> = {
  socio: {
    aria: "Navegación del socio",
    items: [
      { label: "Inicio", icon: Home, active: true },
      { label: "Cuotas", icon: CreditCard },
      { label: "Reservas", icon: Calendar },
      { label: "Perfil", icon: User },
    ],
  },
  admin: {
    aria: "Navegación de administración",
    items: [
      { label: "Inicio", icon: Home, active: true },
      { label: "Socios", icon: Users },
      { label: "Finanzas", icon: Wallet },
      { label: "Configuración", icon: Settings },
    ],
  },
};

function seccionDe(pathname: string): Seccion | null {
  if (pathname.startsWith("/socio")) return secciones.socio;
  if (pathname.startsWith("/admin")) return secciones.admin;
  return null;
}

/** Dock flotante de vidrio, compartido por el Portal del Socio y el Panel Directivo. */
export default function BottomNav() {
  const seccion = seccionDe(usePathname());
  if (!seccion) return null;

  return (
    <nav
      aria-label={seccion.aria}
      className="fixed bottom-4 left-1/2 z-50 mb-[env(safe-area-inset-bottom)] w-[92%] max-w-md -translate-x-1/2 rounded-full border border-white/10 bg-surface/85 px-2 py-2 shadow-2xl shadow-black/60 backdrop-blur-xl"
    >
      <ul className="grid grid-cols-4 gap-1">
        {seccion.items.map(({ label, icon: Icon, active }) => (
          <li key={label}>
            <button
              type="button"
              aria-current={active ? "page" : undefined}
              className={`flex w-full flex-col items-center gap-1 rounded-full px-1 py-2 text-[11px] font-semibold transition-all motion-safe:active:scale-95 ${
                active ? "bg-gold/10 text-gold" : "text-neutral-400 hover:text-white"
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 2} aria-hidden />
              <span className="max-w-full truncate">{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
