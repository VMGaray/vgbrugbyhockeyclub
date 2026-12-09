/**
 * Capa de datos del club.
 *
 * HOY: los datos viven en memoria del servidor (arrancan con src/lib/datos/semilla.ts).
 * Sirve para probar todo el panel, pero los cambios se pierden al reiniciar `npm run dev`
 * y no se comparten entre servidores.
 *
 * PARA CONECTAR UNA BASE REAL (Supabase, Neon + Drizzle, Prisma, Firebase…):
 * escribí otro objeto que cumpla `RepositorioClub` y asignalo a `repo` al final del archivo.
 * El resto de la app (panel, home, portal del socio) no cambia. Detalle en docs/panel-admin.md.
 */
import { CUOTA_MENSUAL } from "@/lib/club";
import { fechaCorta } from "@/lib/formato";
import { crearSemilla, type BaseDeDatos } from "./semilla";
import { hoyISO, sumarMeses } from "./fechas";
import { ROLES_PLANTEL } from "./tipos";
import { avisosAutomaticos, llegaA } from "./avisos";
import type {
  Aviso,
  AvisoSocio,
  ComunicadoAdmin,
  CategoriaItem,
  DeporteItem,
  EstadoCuota,
  EstadoPedido,
  EstadoReserva,
  FotoGaleria,
  Integrante,
  MedioPago,
  Mencion,
  NovedadItem,
  Pago,
  PagoPendiente,
  Pedido,
  Producto,
  PartidoItem,
  ReservaQuincho,
  SocioResumen,
  Sponsor,
  Usuario,
} from "./tipos";

type SinId<T> = Omit<T, "id">;

export interface RepositorioClub {
  // Usuarios y cuotas
  buscarUsuarioPorEmail(email: string): Promise<Usuario | undefined>;
  obtenerUsuario(id: string): Promise<SocioResumen | undefined>;
  listarSocios(): Promise<SocioResumen[]>;
  /** Acredita meses de cuota y lo guarda en el historial. Sin monto, se calcula con CUOTA_MENSUAL. */
  registrarPago(socioId: string, meses: number, opciones?: { monto?: number; medio?: MedioPago }): Promise<void>;
  /** Historial de pagos acreditados de un socio, del más nuevo al más viejo. */
  listarPagos(socioId: string): Promise<Pago[]>;
  /** El socio avisa que pagó; queda pendiente hasta que un admin lo aprueba. */
  informarPago(p: SinId<PagoPendiente>): Promise<void>;
  /** Sin socioId devuelve los de todos los socios. */
  listarPagosPendientes(socioId?: string): Promise<PagoPendiente[]>;
  actualizarContacto(socioId: string, datos: { email: string; telefono?: string }): Promise<void>;
  aprobarPago(pagoId: string): Promise<void>;
  rechazarPago(pagoId: string): Promise<void>;

  // Contenido de la web
  listarNovedades(): Promise<NovedadItem[]>;
  guardarNovedad(n: SinId<NovedadItem>, id?: string): Promise<void>;
  borrarNovedad(id: string): Promise<void>;

  listarFixture(): Promise<PartidoItem[]>;
  guardarPartido(p: SinId<PartidoItem>, id?: string): Promise<void>;
  borrarPartido(id: string): Promise<void>;

  listarDeportes(): Promise<DeporteItem[]>;
  guardarCategoria(deporte: string, c: SinId<CategoriaItem>, id?: string): Promise<void>;
  borrarCategoria(id: string): Promise<void>;

  listarSponsors(): Promise<Sponsor[]>;
  guardarSponsor(s: SinId<Sponsor>, id?: string): Promise<void>;
  borrarSponsor(id: string): Promise<void>;

  // Galería y plantel
  /** Destacadas primero; después de la más nueva a la más vieja. */
  listarFotos(): Promise<FotoGaleria[]>;
  guardarFoto(f: SinId<FotoGaleria>, id?: string): Promise<void>;
  borrarFoto(id: string): Promise<void>;

  /** Cuerpo técnico primero, después capitanes y jugadores (por nombre). */
  listarPlantel(deporte?: Integrante["deporte"]): Promise<Integrante[]>;
  guardarIntegrante(i: SinId<Integrante>, id?: string): Promise<void>;
  borrarIntegrante(id: string): Promise<void>;

  // Quincho
  /** Sin socioId devuelve todas (el admin). El socio ve las suyas y, aparte, la ocupación. */
  listarReservas(socioId?: string): Promise<ReservaQuincho[]>;
  crearReserva(r: SinId<ReservaQuincho>): Promise<void>;
  cambiarEstadoReserva(id: string, estado: EstadoReserva): Promise<void>;
  borrarReserva(id: string): Promise<void>;

  // Menciones y premios
  listarMenciones(socioId?: string): Promise<Mencion[]>;
  guardarMencion(m: SinId<Mencion>, id?: string): Promise<void>;
  borrarMencion(id: string): Promise<void>;

  // Tienda
  listarProductos(): Promise<Producto[]>;
  guardarProducto(p: SinId<Producto>, id?: string): Promise<void>;
  borrarProducto(id: string): Promise<void>;
  listarPedidos(socioId?: string): Promise<Pedido[]>;
  crearPedido(p: SinId<Pedido>): Promise<void>;
  cambiarEstadoPedido(id: string, estado: EstadoPedido): Promise<void>;

  // Avisos (campanita del portal)
  /** Avisos que le llegan a un socio (guardados + automáticos de cuota y apto), del más nuevo al más viejo. */
  listarAvisos(socioId: string): Promise<AvisoSocio[]>;
  /** Guarda un aviso nuevo (comunicado de la comisión o aviso del sistema). */
  publicarAviso(a: SinId<Aviso>): Promise<void>;
  /** Sin ids marca como leídos todos los avisos del socio. */
  marcarAvisosLeidos(socioId: string, ids?: string[]): Promise<void>;
  /** Comunicados enviados por la comisión, con cuántos socios los leyeron. */
  listarComunicados(): Promise<ComunicadoAdmin[]>;
  borrarAviso(id: string): Promise<void>;
}

export function estadoCuota(venceEl: string, hoy = hoyISO()): EstadoCuota {
  return venceEl >= hoy ? "al_dia" : "vencida";
}

/** Quita la contraseña antes de que el dato salga del repositorio. */
function resumir(usuario: Usuario): SocioResumen {
  const u: Partial<Usuario> & Omit<Usuario, "password"> = { ...usuario };
  delete u.password;
  return { ...u, estadoCuota: estadoCuota(u.cuotaVenceEl) };
}

const nuevoId = (prefijo: string) => `${prefijo}${crypto.randomUUID().slice(0, 8)}`;

/** Inserta o reemplaza por id. */
function upsert<T extends { id: string }>(lista: T[], datos: SinId<T>, id: string | undefined, prefijo: string) {
  if (id) {
    const i = lista.findIndex((x) => x.id === id);
    if (i === -1) throw new Error("No se encontró el registro a editar.");
    lista[i] = { ...datos, id } as T;
  } else {
    lista.push({ ...datos, id: nuevoId(prefijo) } as T);
  }
}

function quitar<T extends { id: string }>(lista: T[], id: string) {
  const i = lista.findIndex((x) => x.id === id);
  if (i !== -1) lista.splice(i, 1);
}

/**
 * Se guarda en globalThis para que la recarga en caliente de `next dev`
 * no borre los datos cada vez que se edita un archivo.
 */
// La clave lleva versión: si cambia la forma de la base, un `next dev` abierto arranca de cero.
const global = globalThis as typeof globalThis & { __vgbDBv4?: BaseDeDatos };
const db = (): BaseDeDatos => (global.__vgbDBv4 ??= crearSemilla());
/** Copia profunda: quien lee no puede modificar la "base" por accidente. */
const copia = <T,>(v: T): T => structuredClone(v);

const repoMemoria: RepositorioClub = {
  async buscarUsuarioPorEmail(email) {
    const u = db().usuarios.find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
    return u && copia(u);
  },
  async obtenerUsuario(id) {
    const u = db().usuarios.find((x) => x.id === id);
    return u && resumir(u);
  },
  async listarSocios() {
    return db()
      .usuarios.filter((u) => u.rol === "socio")
      .map(resumir)
      .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  },
  async registrarPago(socioId, meses, opciones = {}) {
    const u = db().usuarios.find((x) => x.id === socioId);
    if (!u) throw new Error("Socio inexistente.");
    const hoy = hoyISO();
    // Si estaba vencida, el período nuevo arranca hoy; si no, se suma al vencimiento actual.
    const desde = u.cuotaVenceEl >= hoy ? u.cuotaVenceEl : hoy;
    u.cuotaVenceEl = sumarMeses(desde, meses);
    u.ultimoPago = hoy;
    db().pagos.push({
      id: nuevoId("pg"),
      socioId,
      fecha: hoy,
      meses,
      monto: opciones.monto ?? meses * CUOTA_MENSUAL,
      medio: opciones.medio ?? "Efectivo",
      cubreHasta: u.cuotaVenceEl,
    });
    db().avisos.push({
      id: nuevoId("av"),
      tipo: "pago",
      titulo: "Pago acreditado",
      mensaje: `Registramos tu pago de ${meses === 1 ? "1 mes" : `${meses} meses`}. Tu cuota ahora vence el ${fechaCorta(u.cuotaVenceEl)}.`,
      fecha: new Date().toISOString(),
      destino: { tipo: "socio", socioId, socioNombre: u.nombre },
      enlace: "/socio/cuota",
    });
  },
  async listarPagos(socioId) {
    return copia(db().pagos.filter((p) => p.socioId === socioId)).sort((a, b) => b.fecha.localeCompare(a.fecha));
  },
  async informarPago(p) {
    upsert(db().pagosPendientes, p, undefined, "pp");
  },
  async listarPagosPendientes(socioId) {
    return copia(db().pagosPendientes.filter((p) => !socioId || p.socioId === socioId));
  },
  async aprobarPago(pagoId) {
    const pago = db().pagosPendientes.find((p) => p.id === pagoId);
    if (!pago) return;
    await this.registrarPago(pago.socioId, pago.meses, { monto: pago.monto, medio: pago.medio ?? "Transferencia" });
    quitar(db().pagosPendientes, pagoId);
  },
  async rechazarPago(pagoId) {
    const pago = db().pagosPendientes.find((p) => p.id === pagoId);
    if (!pago) return;
    quitar(db().pagosPendientes, pagoId);
    db().avisos.push({
      id: nuevoId("av"),
      tipo: "pago",
      titulo: "No pudimos validar tu pago",
      mensaje: `El pago que informaste el ${fechaCorta(pago.fecha)} no se acreditó. Revisá el comprobante o acercate a la secretaría.`,
      fecha: new Date().toISOString(),
      destino: { tipo: "socio", socioId: pago.socioId, socioNombre: pago.socioNombre },
      enlace: "/socio/cuota",
    });
  },
  async actualizarContacto(socioId, { email, telefono }) {
    const u = db().usuarios.find((x) => x.id === socioId);
    if (!u) throw new Error("Socio inexistente.");
    const otro = db().usuarios.find((x) => x.id !== socioId && x.email.toLowerCase() === email.toLowerCase());
    if (otro) throw new Error("Ese email ya lo usa otro socio.");
    u.email = email;
    u.telefono = telefono;
  },

  async listarNovedades() {
    return copia(db().novedades).sort((a, b) => b.fecha.localeCompare(a.fecha));
  },
  async guardarNovedad(n, id) {
    upsert(db().novedades, n, id, "n");
  },
  async borrarNovedad(id) {
    quitar(db().novedades, id);
  },

  async listarFixture() {
    return copia(db().fixture).sort((a, b) => a.fecha.localeCompare(b.fecha));
  },
  async guardarPartido(p, id) {
    upsert(db().fixture, p, id, "p");
  },
  async borrarPartido(id) {
    quitar(db().fixture, id);
  },

  async listarDeportes() {
    return copia(db().deportes);
  },
  async guardarCategoria(deporte, c, id) {
    const deportes = db().deportes;
    const destino = deportes.find((d) => d.nombre === deporte);
    if (!destino) throw new Error("Deporte inexistente.");
    if (id) {
      // Si cambió de deporte, se mueve.
      for (const d of deportes) if (d !== destino) quitar(d.categorias, id);
      const i = destino.categorias.findIndex((x) => x.id === id);
      if (i === -1) destino.categorias.push({ ...c, id });
      else destino.categorias[i] = { ...c, id };
    } else {
      destino.categorias.push({ ...c, id: nuevoId("c") });
    }
  },
  async borrarCategoria(id) {
    for (const d of db().deportes) quitar(d.categorias, id);
  },

  async listarSponsors() {
    return copia(db().sponsors);
  },
  async guardarSponsor(s, id) {
    upsert(db().sponsors, s, id, "s");
  },
  async borrarSponsor(id) {
    quitar(db().sponsors, id);
  },

  async listarFotos() {
    return copia(db().fotos).sort(
      (a, b) => Number(Boolean(b.destacada)) - Number(Boolean(a.destacada)) || b.fecha.localeCompare(a.fecha),
    );
  },
  async guardarFoto(f, id) {
    upsert(db().fotos, f, id, "f");
  },
  async borrarFoto(id) {
    quitar(db().fotos, id);
  },

  async listarPlantel(deporte) {
    return copia(db().plantel.filter((i) => !deporte || i.deporte === deporte)).sort(
      (a, b) => ROLES_PLANTEL.indexOf(a.rol) - ROLES_PLANTEL.indexOf(b.rol) || a.nombre.localeCompare(b.nombre, "es"),
    );
  },
  async guardarIntegrante(i, id) {
    upsert(db().plantel, i, id, "pl");
  },
  async borrarIntegrante(id) {
    quitar(db().plantel, id);
  },

  async listarReservas(socioId) {
    return copia(db().reservas.filter((r) => !socioId || r.socioId === socioId)).sort((a, b) => a.fecha.localeCompare(b.fecha));
  },
  async crearReserva(r) {
    upsert(db().reservas, r, undefined, "r");
  },
  async cambiarEstadoReserva(id, estado) {
    const r = db().reservas.find((x) => x.id === id);
    if (!r) return;
    if (estado === "confirmada") {
      const choca = db().reservas.some(
        (x) => x.id !== id && x.estado === "confirmada" && x.fecha === r.fecha && x.turno === r.turno,
      );
      if (choca) throw new Error("Ya hay una reserva confirmada para ese día y turno.");
    }
    r.estado = estado;
  },
  async borrarReserva(id) {
    quitar(db().reservas, id);
  },

  async listarMenciones(socioId) {
    return copia(db().menciones.filter((m) => !socioId || m.socioId === socioId)).sort((a, b) => b.fecha.localeCompare(a.fecha));
  },
  async guardarMencion(m, id) {
    upsert(db().menciones, m, id, "m");
  },
  async borrarMencion(id) {
    quitar(db().menciones, id);
  },

  async listarProductos() {
    return copia(db().productos);
  },
  async guardarProducto(p, id) {
    upsert(db().productos, p, id, "prod");
  },
  async borrarProducto(id) {
    quitar(db().productos, id);
  },
  async listarPedidos(socioId) {
    return copia(db().pedidos.filter((p) => !socioId || p.socioId === socioId)).sort((a, b) => b.fecha.localeCompare(a.fecha));
  },
  async crearPedido(p) {
    upsert(db().pedidos, p, undefined, "ped");
  },
  async cambiarEstadoPedido(id, estado) {
    const p = db().pedidos.find((x) => x.id === id);
    if (p) p.estado = estado;
  },

  async listarAvisos(socioId) {
    const u = db().usuarios.find((x) => x.id === socioId);
    if (!u) return [];
    const socio = resumir(u);
    const leidos = new Set(db().avisosLeidos[socioId] ?? []);
    return [...db().avisos.filter((a) => llegaA(a.destino, socio)), ...avisosAutomaticos(socio, hoyISO())]
      .map((a) => ({ ...copia(a), leido: leidos.has(a.id) }))
      .sort((a, b) => Date.parse(b.fecha) - Date.parse(a.fecha));
  },
  async publicarAviso(a) {
    upsert(db().avisos, a, undefined, "av");
  },
  async marcarAvisosLeidos(socioId, ids) {
    const todos = ids ?? (await this.listarAvisos(socioId)).map((a) => a.id);
    const leidos = new Set(db().avisosLeidos[socioId] ?? []);
    for (const id of todos) leidos.add(id);
    db().avisosLeidos[socioId] = [...leidos];
  },
  async listarComunicados() {
    const socios = db().usuarios.filter((u) => u.rol === "socio").map(resumir);
    return db()
      .avisos.filter((a) => a.tipo === "comunicado")
      .map((a) => {
        const reciben = socios.filter((s) => llegaA(a.destino, s));
        return {
          ...copia(a),
          destinatarios: reciben.length,
          leidos: reciben.filter((s) => db().avisosLeidos[s.id]?.includes(a.id)).length,
        };
      })
      .sort((a, b) => Date.parse(b.fecha) - Date.parse(a.fecha));
  },
  async borrarAviso(id) {
    quitar(db().avisos, id);
  },
};

/** Repositorio activo. Cambiá esta línea para usar una base de datos real. */
export const repo: RepositorioClub = repoMemoria;
