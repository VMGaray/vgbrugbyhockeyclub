import { LogOut } from "lucide-react";
import { cerrarSesion } from "@/lib/auth/acciones";
import { obtenerSesion } from "@/lib/auth/sesion";

const iniciales = (nombre: string) =>
  nombre
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

/** Nombre del usuario logueado y botón para cerrar sesión. */
export default async function UsuarioActual() {
  const sesion = await obtenerSesion();
  if (!sesion) return null;
  return (
    <div className="flex items-center gap-3 lg:rounded-2xl lg:bg-white/5 lg:p-2">
      <span
        aria-hidden
        className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-gold/15 font-display font-black text-gold lg:flex"
      >
        {iniciales(sesion.nombre)}
      </span>
      <span className="hidden min-w-0 flex-1 lg:block">
        <span className="block truncate text-sm font-semibold text-ink">{sesion.nombre}</span>
        <span className="block text-xs text-muted">Administrador</span>
      </span>
      <form action={cerrarSesion}>
        <button
          type="submit"
          aria-label="Cerrar sesión"
          title="Cerrar sesión"
          className="rounded-full p-2 text-muted transition-colors hover:bg-white/10 hover:text-crimson-bright"
        >
          <LogOut size={18} aria-hidden />
        </button>
      </form>
    </div>
  );
}
