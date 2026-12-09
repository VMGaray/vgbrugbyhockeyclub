"use client";

/**
 * Carrito de la tienda: vive en el navegador (localStorage), así no se pierde
 * al recargar ni al pasar por otras pantallas del portal.
 */
import { useSyncExternalStore } from "react";
import type { ItemCarrito } from "@/app/socio/acciones";

const CLAVE = "vgb-carrito";
const VACIO: ItemCarrito[] = [];

let items: ItemCarrito[] | null = null;
const oyentes = new Set<() => void>();

function leer(): ItemCarrito[] {
  if (items) return items;
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
    items = Array.isArray(guardado) ? guardado : [];
  } catch {
    items = [];
  }
  return items;
}

function guardar(nuevos: ItemCarrito[]) {
  items = nuevos;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(nuevos));
  } catch {
    // Modo privado o sin espacio: el carrito sigue funcionando en memoria.
  }
  oyentes.forEach((o) => o());
}

const mismo = (a: ItemCarrito, productoId: string, talle?: string) => a.productoId === productoId && a.talle === talle;

export const carrito = {
  agregar(productoId: string, talle: string | undefined, cantidad = 1) {
    const actual = leer();
    const existente = actual.find((i) => mismo(i, productoId, talle));
    guardar(
      existente
        ? actual.map((i) => (i === existente ? { ...i, cantidad: Math.min(10, i.cantidad + cantidad) } : i))
        : [...actual, { productoId, talle, cantidad }],
    );
  },
  cambiarCantidad(productoId: string, talle: string | undefined, cantidad: number) {
    guardar(
      cantidad <= 0
        ? leer().filter((i) => !mismo(i, productoId, talle))
        : leer().map((i) => (mismo(i, productoId, talle) ? { ...i, cantidad: Math.min(10, cantidad) } : i)),
    );
  },
  vaciar() {
    guardar([]);
  },
};

function suscribir(oyente: () => void) {
  oyentes.add(oyente);
  // Si se edita en otra pestaña, también se actualiza acá.
  const alCambiarStorage = (e: StorageEvent) => {
    if (e.key !== CLAVE) return;
    items = null;
    oyente();
  };
  window.addEventListener("storage", alCambiarStorage);
  return () => {
    oyentes.delete(oyente);
    window.removeEventListener("storage", alCambiarStorage);
  };
}

export function useCarrito(): ItemCarrito[] {
  return useSyncExternalStore(suscribir, leer, () => VACIO);
}
