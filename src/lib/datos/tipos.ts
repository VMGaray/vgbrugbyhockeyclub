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
};
