/**
 * Modelo de datos del club. Lo usan el panel admin, el portal del socio y la home.
 * Si mañana se conecta una base de datos real, las tablas deberían tener esta forma.
 */
import type { Categoria, Deporte, Novedad, Partido } from "@/lib/club";

export type Rol = "socio" | "admin";

export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  /**
   * SOLO PARA LA DEMO: contraseña en texto plano.
   * Con un backend real esto lo maneja el proveedor de login (nunca se guarda así).
   */
  password: string;
  rol: Rol;
  numeroSocio: string;
  dni: string;
  telefono?: string;
  deporte: "Rugby" | "Hockey";
  categoria: string;
  /** Fecha ISO (AAAA-MM-DD) hasta la que la cuota está paga. */
  cuotaVenceEl: string;
  /** Fecha ISO del último pago registrado. */
  ultimoPago?: string;
  /** Fecha ISO de alta como socio. */
  socioDesde?: string;
  /** Fecha ISO hasta la que vale el apto médico. */
  aptoMedicoVence?: string;
};

export type EstadoCuota = "al_dia" | "vencida";

/** Usuario sin datos sensibles, listo para mandarse al navegador. */
export type SocioResumen = Omit<Usuario, "password"> & { estadoCuota: EstadoCuota };

export type NovedadItem = Novedad & { id: string };
export type PartidoItem = Partido & { id: string };
export type CategoriaItem = Categoria & { id: string };
export type DeporteItem = Omit<Deporte, "categorias"> & { categorias: CategoriaItem[] };

export type Sponsor = {
  id: string;
  nombre: string;
  /** Ruta en /public (p. ej. "/sponsors/panaderia.png") o URL. Sin logo se muestra el nombre. */
  logo?: string;
  url?: string;
};

export type TurnoQuincho = "Mediodía" | "Noche";
export type EstadoReserva = "pendiente" | "confirmada" | "rechazada";

export type ReservaQuincho = {
  id: string;
  socioId: string;
  socioNombre: string;
  fecha: string; // ISO
  turno: TurnoQuincho;
  personas: number;
  motivo?: string;
  estado: EstadoReserva;
};

/** Comprobante de pago que subió un socio y espera aprobación. */
export type PagoPendiente = {
  id: string;
  socioId: string;
  socioNombre: string;
  monto: number;
  fecha: string; // ISO
  /** Meses que cubre el pago. */
  meses: number;
  /** Cómo dice el socio que pagó (si lo informó desde su portal). */
  medio?: MedioPago;
  /** Nro. de operación o comentario del socio. */
  referencia?: string;
};

/* ───────────── Portal del socio ───────────── */

export type MedioPago = "Transferencia" | "Mercado Pago" | "Efectivo";

/** Pago ya acreditado (historial de cuotas del socio). */
export type Pago = {
  id: string;
  socioId: string;
  fecha: string; // ISO
  monto: number;
  meses: number;
  medio: MedioPago;
  /** Hasta qué fecha quedó paga la cuota con este pago. */
  cubreHasta: string; // ISO
};

export type TipoMencion = "Premio" | "Mención" | "Convocatoria" | "Logro";

/** Reconocimiento que el club le da a un socio (lo carga la comisión). */
export type Mencion = {
  id: string;
  socioId: string;
  socioNombre: string;
  tipo: TipoMencion;
  titulo: string;
  detalle?: string;
  fecha: string; // ISO
};

export type CategoriaProducto = "Juego" | "Entrenamiento" | "Abrigo" | "Accesorios";

export type Producto = {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: CategoriaProducto;
  /** Ruta en /public. Sin foto se muestra un ícono. */
  foto?: string;
  /** Vacío = talle único. */
  talles: string[];
  /** false = no se puede pedir (sin stock). */
  disponible: boolean;
};

export type ItemPedido = {
  productoId: string;
  nombre: string;
  talle?: string;
  cantidad: number;
  precioUnitario: number;
};

export type EstadoPedido = "pendiente" | "listo" | "entregado" | "cancelado";

/** Pedido de indumentaria. Se paga y retira en la secretaría (sin pago online por ahora). */
export type Pedido = {
  id: string;
  socioId: string;
  socioNombre: string;
  fecha: string; // ISO
  items: ItemPedido[];
  total: number;
  estado: EstadoPedido;
  nota?: string;
};
