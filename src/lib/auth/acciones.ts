"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { repo } from "@/lib/datos/repositorio";
import { COOKIE_SESION, DURACION_SESION_SEG, firmarSesion } from "./token";

export type EstadoLogin = { error?: string; email?: string };

/** Solo rutas internas: evita redirecciones a otros sitios (?siguiente=https://…). */
function destinoSeguro(valor: FormDataEntryValue | null, fallback: string) {
  const v = typeof valor === "string" ? valor : "";
  return v.startsWith("/") && !v.startsWith("//") ? v : fallback;
}

export async function iniciarSesion(_previo: EstadoLogin, formData: FormData): Promise<EstadoLogin> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Completá email y contraseña.", email };

  // DEMO: comparación directa. Con un proveedor real (Supabase Auth, Auth.js, Clerk…)
  // esta verificación la hace el proveedor y la contraseña nunca llega a este código.
  const usuario = await repo.buscarUsuarioPorEmail(email);
  if (!usuario || usuario.password !== password) {
    return { error: "Email o contraseña incorrectos.", email };
  }

  const token = await firmarSesion({ id: usuario.id, nombre: usuario.nombre, rol: usuario.rol });
  (await cookies()).set(COOKIE_SESION, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACION_SESION_SEG,
  });

  const inicio = usuario.rol === "admin" ? "/admin" : "/socio";
  const destino = destinoSeguro(formData.get("siguiente"), inicio);
  // Un socio no puede ir a /admin aunque lo pida el link.
  redirect(usuario.rol !== "admin" && destino.startsWith("/admin") ? "/socio" : destino);
}

export async function cerrarSesion() {
  (await cookies()).delete(COOKIE_SESION);
  redirect("/login");
}
