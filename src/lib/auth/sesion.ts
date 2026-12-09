/**
 * Acceso a la sesión desde el servidor. Cada página protegida y cada Server Action
 * vuelve a verificar acá (el proxy redirige, pero no alcanza como única barrera).
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_SESION, verificarSesion, type Sesion } from "./token";

export async function obtenerSesion(): Promise<Sesion | null> {
  const almacen = await cookies();
  return verificarSesion(almacen.get(COOKIE_SESION)?.value);
}

/** Para páginas: sin sesión manda al login; sin rol admin, al portal del socio. */
export async function exigirAdminPagina(): Promise<Sesion> {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login?siguiente=/admin");
  if (sesion.rol !== "admin") redirect("/socio");
  return sesion;
}

export async function exigirSocioPagina(): Promise<Sesion> {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login?siguiente=/socio");
  return sesion;
}

export class NoAutorizado extends Error {
  constructor() {
    super("Tu sesión no tiene permisos de administrador. Volvé a ingresar.");
  }
}

/** Para Server Actions: corta si quien llama no es admin (las acciones son públicas por URL). */
export async function exigirAdmin(): Promise<Sesion> {
  const sesion = await obtenerSesion();
  if (sesion?.rol !== "admin") throw new NoAutorizado();
  return sesion;
}

export class SinSesion extends Error {
  constructor() {
    super("Tu sesión venció. Volvé a ingresar.");
  }
}

/** Para Server Actions del portal: cualquier usuario logueado (socio o admin) actúa sobre sus propios datos. */
export async function exigirSocio(): Promise<Sesion> {
  const sesion = await obtenerSesion();
  if (!sesion) throw new SinSesion();
  return sesion;
}
