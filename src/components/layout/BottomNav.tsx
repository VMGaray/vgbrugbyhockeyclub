"use client";

import { usePathname } from "next/navigation";
import { Calendar, CreditCard, Home, User } from "lucide-react";

const items = [
  { label: "Inicio", icon: Home, active: true },
  { label: "Cuotas", icon: CreditCard, active: false },
  { label: "Reservas", icon: Calendar, active: false },
  { label: "Perfil", icon: User, active: false },
];

export default function BottomNav() {
  const pathname = usePathname();

  if (!pathname.startsWith("/socio")) return null;

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-50 w-full rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_3px_rgb(0_0_0/0.08)]"
    >
      <ul className="grid grid-cols-4 px-2 py-2">
        {items.map(({ label, icon: Icon, active }) => (
          <li key={label}>
            <button
              type="button"
              aria-current={active ? "page" : undefined}
              className={`flex w-full flex-col items-center gap-1 rounded-2xl py-2 text-xs font-medium transition-colors active:bg-gray-100 ${
                active ? "text-yellow-600" : "text-gray-500"
              }`}
            >
              <Icon size={24} strokeWidth={active ? 2.5 : 2} aria-hidden />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
