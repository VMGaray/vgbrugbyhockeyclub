"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, CreditCard, Home, ShoppingBag, User, type LucideIcon } from "lucide-react";
import { useCarrito } from "./carrito";

export const seccionesSocio: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/socio", label: "Inicio", icon: Home },
  { href: "/socio/cuota", label: "Cuota", icon: CreditCard },
  { href: "/socio/quincho", label: "Quincho", icon: CalendarDays },
  { href: "/socio/tienda", label: "Tienda", icon: ShoppingBag },
  { href: "/socio/perfil", label: "Perfil", icon: User },
];

const activa = (pathname: string, href: string) => (href === "/socio" ? pathname === "/socio" : pathname.startsWith(href));

/** Globito con la cantidad de prendas en el carrito. */
function Contador() {
  const total = useCarrito().reduce((t, i) => t + i.cantidad, 0);
  if (!total) return null;
  return (
    <span className="absolute -top-1 -right-1 flex min-w-4.5 items-center justify-center rounded-full bg-crimson px-1 text-[10px] leading-4.5 font-bold text-white">
      {total}
      <span className="sr-only"> en el carrito</span>
    </span>
  );
}

/**
 * Navegación del portal: fila de pestañas en desktop y dock flotante en mobile
 * (al alcance del pulgar).
 */
export default function SocioNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop / tablet */}
      <nav aria-label="Secciones del portal" className="hidden md:block">
        <ul className="flex gap-1 rounded-full border border-line bg-surface/70 p-1 backdrop-blur-xl">
          {seccionesSocio.map(({ href, label, icon: Icon }) => {
            const esActiva = activa(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={esActiva ? "page" : undefined}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    esActiva ? "bg-gold text-black" : "text-muted hover:bg-white/5 hover:text-ink"
                  }`}
                >
                  <Icon size={16} aria-hidden strokeWidth={esActiva ? 2.5 : 2} />
                  {label}
                  {href === "/socio/tienda" && <Contador />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile: dock de vidrio */}
      <nav
        aria-label="Secciones del portal"
        className="fixed bottom-4 left-1/2 z-50 mb-[env(safe-area-inset-bottom)] w-[94%] max-w-md -translate-x-1/2 rounded-full border border-white/10 bg-surface/85 px-2 py-2 shadow-2xl shadow-black/60 backdrop-blur-xl md:hidden"
      >
        <ul className="grid grid-cols-5 gap-1">
          {seccionesSocio.map(({ href, label, icon: Icon }) => {
            const esActiva = activa(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={esActiva ? "page" : undefined}
                  className={`flex w-full flex-col items-center gap-1 rounded-full px-1 py-2 text-[11px] font-semibold transition-all motion-safe:active:scale-95 ${
                    esActiva ? "bg-gold/10 text-gold" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <span className="relative">
                    <Icon size={22} strokeWidth={esActiva ? 2.5 : 2} aria-hidden />
                    {href === "/socio/tienda" && <Contador />}
                  </span>
                  <span className="max-w-full truncate">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
