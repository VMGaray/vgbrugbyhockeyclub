/**
 * Primera barrera de acceso: sin sesión, /admin y /socio mandan al login;
 * un socio que entra a /admin va a su portal. Las páginas y acciones vuelven
 * a verificar en el servidor (src/lib/auth/sesion.ts).
 */
import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_SESION, verificarSesion } from "@/lib/auth/token";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sesion = await verificarSesion(request.cookies.get(COOKIE_SESION)?.value);

  if (!sesion) {
    const login = new URL("/login", request.url);
    login.searchParams.set("siguiente", pathname);
    return NextResponse.redirect(login);
  }
  if (pathname.startsWith("/admin") && sesion.rol !== "admin") {
    return NextResponse.redirect(new URL("/socio", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/socio/:path*"],
};
