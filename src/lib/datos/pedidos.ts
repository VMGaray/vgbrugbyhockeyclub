import type { EstadoPedido } from "./tipos";

/** Cómo se muestra cada estado de un pedido de la tienda (portal y panel). */
export const ESTADO_PEDIDO: Record<EstadoPedido, { texto: string; tono: "ok" | "alerta" | "peligro" | "neutro" }> = {
  pendiente: { texto: "Recibido", tono: "alerta" },
  listo: { texto: "Listo para retirar", tono: "ok" },
  entregado: { texto: "Entregado", tono: "neutro" },
  cancelado: { texto: "Cancelado", tono: "peligro" },
};
