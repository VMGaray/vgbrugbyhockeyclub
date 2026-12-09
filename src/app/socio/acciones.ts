"use server";

/**
 * Server Actions del portal del socio. Cada una toma el socio de la sesión
 * (nunca de un campo del formulario): un socio solo puede actuar sobre sus datos.
 */
import { refresh } from "next/cache";
import { CUOTA_MENSUAL } from "@/lib/club";
import { exigirSocio, obtenerSesion } from "@/lib/auth/sesion";
import { resumenAvisos, type ResumenAvisos } from "@/lib/datos/resumen-avisos";
import { repo } from "@/lib/datos/repositorio";
import { esFechaISO, hoyISO, sumarDias } from "@/lib/datos/fechas";
import { DIAS_MAXIMOS_RESERVA, PERSONAS_MAXIMAS, TURNOS } from "@/lib/datos/quincho";
import type { ItemPedido, MedioPago, TurnoQuincho } from "@/lib/datos/tipos";
import type { Resultado } from "@/app/admin/acciones";

const texto = (fd: FormData, campo: string) => String(fd.get(campo) ?? "").trim();
const opcional = (fd: FormData, campo: string) => texto(fd, campo) || undefined;

class ErrorValidacion extends Error {}
function exigir(condicion: unknown, mensaje: string): asserts condicion {
  if (!condicion) throw new ErrorValidacion(mensaje);
}

async function ejecutar(tarea: (socio: { id: string; nombre: string }) => Promise<void>): Promise<Resultado> {
  try {
    const sesion = await exigirSocio();
    const socio = await repo.obtenerUsuario(sesion.id);
    exigir(socio, "No encontramos tu ficha de socio.");
    await tarea(socio);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "No se pudo guardar. Probá de nuevo." };
  }
  refresh();
  return { ok: true };
}

/* ───────────── Cuota ───────────── */

const MEDIOS: MedioPago[] = ["Transferencia", "Mercado Pago", "Efectivo"];

export async function informarPago(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async (socio) => {
    const meses = Number(texto(fd, "meses"));
    const medio = texto(fd, "medio") as MedioPago;
    exigir(Number.isInteger(meses) && meses >= 1 && meses <= 12, "Elegí cuántos meses pagaste.");
    exigir(MEDIOS.includes(medio), "Elegí cómo pagaste.");
    const pendientes = await repo.listarPagosPendientes(socio.id);
    exigir(pendientes.length < 3, "Ya tenés pagos en revisión. Esperá a que la comisión los apruebe.");
    await repo.informarPago({
      socioId: socio.id,
      socioNombre: socio.nombre,
      // El monto lo calcula el servidor: el socio no puede informar otro valor.
      monto: meses * CUOTA_MENSUAL,
      meses,
      medio,
      referencia: opcional(fd, "referencia")?.slice(0, 80),
      fecha: hoyISO(),
    });
  });
}

/* ───────────── Quincho ───────────── */

export async function pedirReserva(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async (socio) => {
    const fecha = texto(fd, "fecha");
    const turno = texto(fd, "turno") as TurnoQuincho;
    const personas = Number(texto(fd, "personas"));
    const hoy = hoyISO();
    exigir(esFechaISO(fecha), "Elegí un día en el calendario.");
    exigir(fecha > hoy, "Las reservas se piden con al menos un día de anticipación.");
    exigir(fecha <= sumarDias(hoy, DIAS_MAXIMOS_RESERVA), `Se puede reservar hasta ${DIAS_MAXIMOS_RESERVA} días adelante.`);
    exigir(TURNOS.includes(turno), "Elegí el turno.");
    exigir(Number.isInteger(personas) && personas > 0 && personas <= PERSONAS_MAXIMAS, `Indicá entre 1 y ${PERSONAS_MAXIMAS} personas.`);

    const reservas = (await repo.listarReservas()).filter((r) => r.fecha === fecha && r.turno === turno && r.estado !== "rechazada");
    exigir(!reservas.some((r) => r.estado === "confirmada"), "Ese turno ya está reservado. Elegí otro.");
    exigir(!reservas.some((r) => r.socioId === socio.id), "Ya pediste ese turno.");

    await repo.crearReserva({
      socioId: socio.id,
      socioNombre: socio.nombre,
      fecha,
      turno,
      personas,
      motivo: opcional(fd, "motivo")?.slice(0, 80),
      estado: "pendiente",
    });
  });
}

export async function cancelarReserva(id: string): Promise<Resultado> {
  return ejecutar(async (socio) => {
    const reserva = (await repo.listarReservas(socio.id)).find((r) => r.id === id);
    exigir(reserva, "No encontramos esa reserva.");
    exigir(reserva.fecha > hoyISO(), "No se puede cancelar una reserva de hoy o pasada. Hablá con la secretaría.");
    await repo.borrarReserva(id);
  });
}

/* ───────────── Tienda ───────────── */

export type ItemCarrito = { productoId: string; talle?: string; cantidad: number };

export async function confirmarPedido(items: ItemCarrito[], nota?: string): Promise<Resultado> {
  return ejecutar(async (socio) => {
    exigir(Array.isArray(items) && items.length > 0 && items.length <= 20, "El carrito está vacío.");
    const productos = await repo.listarProductos();

    // Precios y nombres salen del catálogo, no de lo que manda el navegador.
    const lineas: ItemPedido[] = items.map((i) => {
      const p = productos.find((x) => x.id === i.productoId);
      exigir(p, "Un producto del carrito ya no está en el catálogo. Quitalo y probá de nuevo.");
      exigir(p.disponible, `${p.nombre} está sin stock por ahora.`);
      exigir(Number.isInteger(i.cantidad) && i.cantidad >= 1 && i.cantidad <= 10, "Cantidad inválida.");
      if (p.talles.length) exigir(i.talle && p.talles.includes(i.talle), `Elegí un talle para ${p.nombre}.`);
      return { productoId: p.id, nombre: p.nombre, talle: p.talles.length ? i.talle : undefined, cantidad: i.cantidad, precioUnitario: p.precio };
    });

    await repo.crearPedido({
      socioId: socio.id,
      socioNombre: socio.nombre,
      fecha: hoyISO(),
      items: lineas,
      total: lineas.reduce((t, l) => t + l.cantidad * l.precioUnitario, 0),
      estado: "pendiente",
      nota: typeof nota === "string" ? nota.trim().slice(0, 140) || undefined : undefined,
    });
  });
}

export async function cancelarPedido(id: string): Promise<Resultado> {
  return ejecutar(async (socio) => {
    const pedido = (await repo.listarPedidos(socio.id)).find((p) => p.id === id);
    exigir(pedido, "No encontramos ese pedido.");
    exigir(pedido.estado === "pendiente", "Ese pedido ya se está preparando. Hablá con la secretaría.");
    await repo.cambiarEstadoPedido(id, "cancelado");
  });
}

/* ───────────── Perfil ───────────── */

export async function actualizarContacto(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async (socio) => {
    const email = texto(fd, "email").toLowerCase();
    const telefono = opcional(fd, "telefono");
    exigir(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "El email no es válido.");
    exigir(!telefono || /^[\d\s()+-]{6,20}$/.test(telefono), "El teléfono solo puede tener números, espacios y guiones.");
    await repo.actualizarContacto(socio.id, { email, telefono });
  });
}

/* ───────────── Avisos ───────────── */

/** Sin ids marca todos como leídos. */
export async function marcarAvisosLeidos(ids?: string[]): Promise<Resultado> {
  return ejecutar(async (socio) => {
    exigir(ids === undefined || (Array.isArray(ids) && ids.length <= 100 && ids.every((i) => typeof i === "string")), "Pedido inválido.");
    await repo.marcarAvisosLeidos(socio.id, ids);
  });
}

/** La campanita pregunta cada tanto si hay avisos nuevos (sin recargar la página). */
export async function consultarAvisos(): Promise<ResumenAvisos | null> {
  const sesion = await obtenerSesion();
  if (!sesion) return null;
  return resumenAvisos(sesion.id);
}
