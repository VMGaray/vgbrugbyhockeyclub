"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  Award,
  Bell,
  CalendarCheck,
  Clock,
  ExternalLink,
  Handshake,
  Images,
  LayoutDashboard,
  Shirt,
  Newspaper,
  ShoppingBag,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import Escudo from "@/components/Escudo";

export const seccionesAdmin: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/socios", label: "Socios y cuotas", icon: Users },
  { href: "/admin/avisos", label: "Avisos a socios", icon: Bell },
  { href: "/admin/novedades", label: "Novedades", icon: Newspaper },
  { href: "/admin/fixture", label: "Fixture", icon: Trophy },
  { href: "/admin/horarios", label: "Horarios", icon: Clock },
  { href: "/admin/plantel", label: "Plantel", icon: Shirt },
  { href: "/admin/galeria", label: "Galería", icon: Images },
  { href: "/admin/quincho", label: "Quincho", icon: CalendarCheck },
  { href: "/admin/tienda", label: "Tienda", icon: ShoppingBag },
  { href: "/admin/menciones", label: "Menciones", icon: Award },
  { href: "/admin/sponsors", label: "Sponsors", icon: Handshake },
];

const activa = (pathname: string, href: string) =>
  href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

/**
 * Navegación del panel: barra lateral fija en desktop y, en mobile,
 * una cabecera con las secciones en una fila deslizable.
 * `usuario` llega desde el servidor (nombre + botón de salir).
 */
export default function AdminNav({ usuario }: { usuario: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-6 py-6 lg:flex">
        <Link href="/admin" className="flex items-center gap-3 rounded-2xl px-2">
          <Escudo preload size={40} className="size-10 shrink-0" />
          <span>
            <span className="block text-[11px] font-semibold tracking-widest text-gold uppercase">Club OS</span>
            <span className="block font-display text-xl leading-tight font-black text-ink uppercase">Panel Directivo</span>
          </span>
        </Link>

        <nav aria-label="Secciones del panel" className="flex-1">
          <ul className="flex flex-col gap-1">
            {seccionesAdmin.map(({ href, label, icon: Icon }) => {
              const esActiva = activa(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={esActiva ? "page" : undefined}
                    className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                      esActiva
                        ? "bg-gold/10 text-gold shadow-[inset_2px_0_0_var(--color-gold)]"
                        : "text-muted hover:bg-white/5 hover:text-ink"
                    }`}
                  >
                    <Icon size={18} aria-hidden strokeWidth={esActiva ? 2.5 : 2} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 border-t border-line pt-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-gold"
          >
            <ExternalLink size={16} aria-hidden /> Ver la web
          </Link>
          {usuario}
        </div>
      </aside>

      {/* Mobile / tablet */}
      {/* header: así el logo y el usuario quedan dentro de un landmark (lectores de pantalla) */}
      <header className="sticky top-0 z-40 -mx-4 border-b border-line bg-obsidian/85 px-4 pt-3 backdrop-blur-xl md:-mx-8 md:px-8 lg:hidden">
        <div className="mb-3 flex items-center justify-between gap-3">
          <Link href="/admin" className="flex min-w-0 items-center gap-2">
            <Escudo preload size={32} className="size-8 shrink-0" />
            <span className="truncate font-display text-lg font-black text-ink uppercase">Panel Directivo</span>
          </Link>
          {usuario}
        </div>
        <nav aria-label="Secciones del panel" className="-mx-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:-mx-8 md:px-8">
          <ul className="flex w-max gap-2">
            {seccionesAdmin.map(({ href, label, icon: Icon }) => {
              const esActiva = activa(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={esActiva ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                      esActiva ? "border-gold/40 bg-gold/10 text-gold" : "border-line text-muted hover:text-ink"
                    }`}
                  >
                    <Icon size={16} aria-hidden />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
    </>
  );
}
