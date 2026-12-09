/**
 * Sesión en una cookie firmada (HMAC-SHA256). Usa solo Web Crypto, así sirve
 * tanto en src/proxy.ts como en componentes de servidor y Server Actions.
 */
import type { Rol } from "@/lib/datos/tipos";

export const COOKIE_SESION = "vgb_sesion";
export const DURACION_SESION_SEG = 60 * 60 * 24 * 7; // 7 días

export type Sesion = { id: string; nombre: string; rol: Rol; exp: number };

const SECRETO_DEMO = "vgb-secreto-solo-para-desarrollo-cambiar-en-produccion";
let avisado = false;

function secreto(): string {
  const s = process.env.AUTH_SECRET;
  if (s) return s;
  if (!avisado && process.env.NODE_ENV === "production") {
    avisado = true;
    console.warn("[auth] Falta la variable AUTH_SECRET: se usa un secreto de demo. Configurala antes de usar datos reales.");
  }
  return SECRETO_DEMO;
}

const codificador = new TextEncoder();

function aBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function deBase64Url(texto: string): Uint8Array<ArrayBuffer> {
  const bin = atob(texto.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function clave() {
  return crypto.subtle.importKey("raw", codificador.encode(secreto()), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

export async function firmarSesion(datos: Omit<Sesion, "exp">): Promise<string> {
  const sesion: Sesion = { ...datos, exp: Math.floor(Date.now() / 1000) + DURACION_SESION_SEG };
  const cuerpo = aBase64Url(codificador.encode(JSON.stringify(sesion)));
  const firma = new Uint8Array(await crypto.subtle.sign("HMAC", await clave(), codificador.encode(cuerpo)));
  return `${cuerpo}.${aBase64Url(firma)}`;
}

/** Devuelve la sesión si la firma es válida y no venció; si no, null. */
export async function verificarSesion(token: string | undefined): Promise<Sesion | null> {
  if (!token) return null;
  const [cuerpo, firma] = token.split(".");
  if (!cuerpo || !firma) return null;
  try {
    const valida = await crypto.subtle.verify("HMAC", await clave(), deBase64Url(firma), codificador.encode(cuerpo));
    if (!valida) return null;
    const sesion = JSON.parse(new TextDecoder().decode(deBase64Url(cuerpo))) as Sesion;
    return sesion.exp > Date.now() / 1000 ? sesion : null;
  } catch {
    return null;
  }
}
