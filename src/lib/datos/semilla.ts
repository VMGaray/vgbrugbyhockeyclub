/**
 * Datos iniciales de la demo. Novedades, fixture y horarios salen de src/lib/club.ts
 * (lo mismo que ya mostraba la home); socios, sponsors, reservas y pagos son inventados.
 */
import { CUOTA_MENSUAL, deportes, fixture, novedades } from "@/lib/club";
import { CREDENCIALES_DEMO } from "./demo";
import { fotosSemilla, plantelSemilla } from "./semilla-galeria";
import { hoyISO, sumarDias, sumarMeses } from "./fechas";
import type {
  Aviso,
  DeporteItem,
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
  Sponsor,
  Usuario,
} from "./tipos";

export type BaseDeDatos = {
  usuarios: Usuario[];
  novedades: NovedadItem[];
  fixture: PartidoItem[];
  deportes: DeporteItem[];
  sponsors: Sponsor[];
  reservas: ReservaQuincho[];
  pagosPendientes: PagoPendiente[];
  pagos: Pago[];
  menciones: Mencion[];
  productos: Producto[];
  pedidos: Pedido[];
  fotos: FotoGaleria[];
  plantel: Integrante[];
  avisos: Aviso[];
  /** Ids de avisos leídos por cada socio (clave: id del socio). */
  avisosLeidos: Record<string, string[]>;
};

/**
 * PENDIENTE: catálogo de ejemplo. Precios y productos inventados; se editan desde /admin/tienda.
 */
const productosSemilla: Producto[] = [
  { id: "prod1", nombre: "Camiseta de juego titular", descripcion: "La oficial: negra con vivos rojo y dorado. Tela de alta resistencia para el contacto.", precio: 48_000, categoria: "Juego", foto: "/fotos/camiseta-1.jpg", talles: ["XS", "S", "M", "L", "XL", "XXL"], disponible: true },
  { id: "prod2", nombre: "Camiseta alternativa", descripcion: "Segunda camiseta para partidos de visitante. Corte entallado, secado rápido.", precio: 46_000, categoria: "Juego", foto: "/fotos/camiseta-2.jpg", talles: ["XS", "S", "M", "L", "XL"], disponible: true },
  { id: "prod3", nombre: "Short de rugby", descripcion: "Short negro reforzado con bolsillo interno.", precio: 22_000, categoria: "Juego", talles: ["S", "M", "L", "XL"], disponible: true },
  { id: "prod4", nombre: "Pollera de hockey", descripcion: "Pollera-short negra con escudo bordado.", precio: 26_000, categoria: "Juego", talles: ["XS", "S", "M", "L"], disponible: true },
  { id: "prod5", nombre: "Medias oficiales", descripcion: "Medias largas a rayas rojo y dorado.", precio: 9_500, categoria: "Juego", talles: ["Niños", "Adultos"], disponible: true },
  { id: "prod6", nombre: "Buzo de entrenamiento", descripcion: "Buzo con cuello media cierre y escudo bordado.", precio: 58_000, categoria: "Entrenamiento", talles: ["S", "M", "L", "XL", "XXL"], disponible: true },
  { id: "prod7", nombre: "Campera rompevientos", descripcion: "Impermeable y liviana, ideal para el invierno serrano.", precio: 72_000, categoria: "Abrigo", talles: ["S", "M", "L", "XL"], disponible: false },
  { id: "prod8", nombre: "Botella térmica VGB", descripcion: "Acero inoxidable, 750 ml, con el escudo grabado.", precio: 18_000, categoria: "Accesorios", talles: [], disponible: true },
];

const MEDIOS: MedioPago[] = ["Transferencia", "Mercado Pago", "Efectivo"];


type SocioSemilla = [nombre: string, deporte: Usuario["deporte"], categoria: string, venceEnDias: number];

const sociosSemilla: SocioSemilla[] = [
  ["Sofía Martínez", "Hockey", "Primera", 6],
  ["Juan Pérez", "Rugby", "Superior", -12],
  ["Camila Rodríguez", "Hockey", "Sexta", 5],
  ["Tomás Gómez", "Rugby", "Juveniles", -40],
  ["Valentina López", "Hockey", "Séptima", 18],
  ["Mateo Fernández", "Rugby", "Superior", 27],
  ["Lucía Romero", "Hockey", "Primera", -3],
  ["Benjamín Díaz", "Rugby", "Infantiles", 11],
  ["Martina Álvarez", "Hockey", "Sexta", 30],
  ["Santiago Torres", "Rugby", "Rugby Tag", -65],
  ["Julieta Ruiz", "Hockey", "Primera", 2],
  ["Felipe Herrera", "Rugby", "Juveniles", 14],
  ["Agustina Sosa", "Hockey", "Séptima", -20],
  ["Nicolás Castro", "Rugby", "Superior", 8],
];

export function crearSemilla(): BaseDeDatos {
  const hoy = hoyISO();
  const slug = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const socios: Usuario[] = sociosSemilla.map(([nombre, deporte, categoria, vence], i) => ({
    id: `u${i + 1}`,
    nombre,
    // El primer socio es el usuario de prueba "socio".
    email: i === 0 ? CREDENCIALES_DEMO.socio.email : `${slug(nombre).split("-")[0]}.${slug(nombre).split("-")[1]}@mail.com`,
    password: i === 0 ? CREDENCIALES_DEMO.socio.password : "socio123",
    rol: "socio",
    numeroSocio: `VGB-${String(401 + i).padStart(4, "0")}`,
    dni: String(40_100_000 + i * 73_211),
    deporte,
    categoria,
    cuotaVenceEl: sumarDias(hoy, vence),
    ultimoPago: sumarDias(hoy, vence - 30),
    socioDesde: sumarMeses(hoy, -(14 + i * 7)),
    aptoMedicoVence: sumarDias(hoy, i % 4 === 3 ? -15 : 120 + i * 9),
    telefono: i === 0 ? "3546 40-1234" : undefined,
  }));

  // Historial: un pago por mes hacia atrás desde el último, para cada socio.
  const pagos: Pago[] = socios.flatMap((s, i) =>
    Array.from({ length: i === 0 ? 8 : 4 }, (_, k) => ({
      id: `pg${i + 1}-${k + 1}`,
      socioId: s.id,
      fecha: sumarMeses(s.ultimoPago!, -k),
      monto: CUOTA_MENSUAL,
      meses: 1,
      medio: MEDIOS[(i + k) % MEDIOS.length],
      cubreHasta: sumarMeses(s.cuotaVenceEl, -k),
    })),
  );

  const admin: Usuario = {
    id: "admin1",
    nombre: "Comisión Directiva",
    email: CREDENCIALES_DEMO.admin.email,
    password: CREDENCIALES_DEMO.admin.password,
    rol: "admin",
    numeroSocio: "VGB-0001",
    dni: "30000000",
    deporte: "Rugby",
    categoria: "Superior",
    cuotaVenceEl: sumarDias(hoy, 60),
  };

  // Fecha-hora de hace X horas (los avisos de ejemplo quedan "frescos" al arrancar).
  const haceHoras = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString();

  const avisos: Aviso[] = [
    {
      id: "av1",
      tipo: "comunicado",
      titulo: "Cena de fin de año del club",
      mensaje: "Sábado 20 de diciembre a las 21 hs en el quincho. Tarjetas en la secretaría hasta el miércoles 17. ¡Los esperamos con las familias!",
      fecha: haceHoras(3),
      destino: { tipo: "todos" },
      importante: true,
    },
    {
      id: "av2",
      tipo: "comunicado",
      titulo: "Hockey: cambia el horario del jueves",
      mensaje: "Por el calor, esta semana Primera y Sexta entrenan el jueves de 19:30 a 21 hs. Traer agua y protector solar.",
      fecha: haceHoras(26),
      destino: { tipo: "deporte", deporte: "Hockey" },
    },
    {
      id: "av3",
      tipo: "comunicado",
      titulo: "Rugby: convocados para el sábado",
      mensaje: "La lista de Superior para el partido del sábado ya está en el grupo. Presentación 13 hs en el club.",
      fecha: haceHoras(30),
      destino: { tipo: "deporte", deporte: "Rugby" },
    },
    {
      id: "av4",
      tipo: "mencion",
      titulo: "¡Nueva distinción: Mejor jugadora de Primera!",
      mensaje: "La comisión sumó un premio a tu perfil. ¡Felicitaciones!",
      fecha: haceHoras(24 * 10),
      destino: { tipo: "socio", socioId: "u1", socioNombre: "Sofía Martínez" },
      enlace: "/socio/perfil#menciones",
    },
    {
      id: "av5",
      tipo: "tienda",
      titulo: "Tu pedido está listo para retirar",
      mensaje: "Medias oficiales (x2). Pasá por la secretaría de lunes a viernes de 18 a 21 hs.",
      fecha: haceHoras(24 * 18),
      destino: { tipo: "socio", socioId: "u1", socioNombre: "Sofía Martínez" },
      enlace: "/socio/tienda",
    },
    {
      id: "av6",
      tipo: "comunicado",
      titulo: "Asamblea anual de socios",
      mensaje: "Se aprobó la memoria y el balance. El acta está disponible en la secretaría para quien quiera consultarla.",
      fecha: haceHoras(24 * 15),
      destino: { tipo: "todos" },
    },
    {
      id: "av7",
      tipo: "quincho",
      titulo: "Reserva del quincho confirmada",
      mensaje: "Te esperamos el día reservado (turno Noche). Recordá dejar el quincho limpio al terminar.",
      fecha: haceHoras(48),
      destino: { tipo: "socio", socioId: "u6", socioNombre: "Mateo Fernández" },
      enlace: "/socio/quincho",
    },
  ];

  let cat = 0;
  return {
    avisos,
    avisosLeidos: { u1: ["av4", "av5", "av6"], u2: ["av1", "av6"], u3: ["av6"], u6: ["av1", "av3", "av6", "av7"], u9: ["av1", "av2"] },
    usuarios: [admin, ...socios],
    novedades: novedades.map((n, i) => ({ ...n, id: `n${i + 1}` })),
    fixture: fixture.map((p, i) => ({ ...p, id: `p${i + 1}` })),
    deportes: deportes.map((d) => ({
      ...d,
      categorias: d.categorias.map((c) => ({ ...c, id: `c${++cat}` })),
    })),
    sponsors: Array.from({ length: 6 }, (_, i) => ({ id: `s${i + 1}`, nombre: `Sponsor ${i + 1}` })),
    reservas: [
      { id: "r1", socioId: "u1", socioNombre: "Sofía Martínez", fecha: sumarDias(hoy, 4), turno: "Mediodía", personas: 25, motivo: "Cumpleaños", estado: "pendiente" },
      { id: "r2", socioId: "u6", socioNombre: "Mateo Fernández", fecha: sumarDias(hoy, 4), turno: "Noche", personas: 40, motivo: "Tercer tiempo Superior", estado: "confirmada" },
      { id: "r3", socioId: "u9", socioNombre: "Martina Álvarez", fecha: sumarDias(hoy, 11), turno: "Mediodía", personas: 15, motivo: "Asado de Sexta", estado: "pendiente" },
      { id: "r4", socioId: "u2", socioNombre: "Juan Pérez", fecha: sumarDias(hoy, -6), turno: "Noche", personas: 30, estado: "confirmada" },
    ],
    pagos,
    menciones: [
      { id: "m1", socioId: "u1", socioNombre: "Sofía Martínez", tipo: "Premio", titulo: "Mejor jugadora de Primera", detalle: "Elegida por el plantel y el cuerpo técnico en la cena de fin de temporada.", fecha: sumarDias(hoy, -10) },
      { id: "m2", socioId: "u1", socioNombre: "Sofía Martínez", tipo: "Convocatoria", titulo: "Preselección de Córdoba", detalle: "Convocada a la concentración del seleccionado provincial.", fecha: sumarDias(hoy, -75) },
      { id: "m3", socioId: "u1", socioNombre: "Sofía Martínez", tipo: "Logro", titulo: "50 partidos con la camiseta del club", fecha: sumarDias(hoy, -160) },
      { id: "m4", socioId: "u1", socioNombre: "Sofía Martínez", tipo: "Mención", titulo: "Compromiso con el club", detalle: "Por acompañar los entrenamientos de Séptima todo el año.", fecha: sumarDias(hoy, -300) },
      { id: "m5", socioId: "u6", socioNombre: "Mateo Fernández", tipo: "Premio", titulo: "Try del año", fecha: sumarDias(hoy, -12) },
      { id: "m6", socioId: "u12", socioNombre: "Felipe Herrera", tipo: "Convocatoria", titulo: "Seleccionado juvenil de la Unión Cordobesa", fecha: sumarDias(hoy, -40) },
    ],
    productos: productosSemilla,
    fotos: fotosSemilla,
    plantel: plantelSemilla,
    pedidos: [
      {
        id: "ped1",
        socioId: "u1",
        socioNombre: "Sofía Martínez",
        fecha: sumarDias(hoy, -20),
        items: [{ productoId: "prod5", nombre: "Medias oficiales", talle: "Adultos", cantidad: 2, precioUnitario: 9_500 }],
        total: 19_000,
        estado: "entregado",
      },
      {
        id: "ped2",
        socioId: "u3",
        socioNombre: "Camila Rodríguez",
        fecha: sumarDias(hoy, -2),
        items: [{ productoId: "prod1", nombre: "Camiseta de juego titular", talle: "S", cantidad: 1, precioUnitario: 48_000 }],
        total: 48_000,
        estado: "pendiente",
      },
    ],
    pagosPendientes: [
      { id: "pp1", socioId: "u2", socioNombre: "Juan Pérez", monto: 45_000, fecha: sumarDias(hoy, -1), meses: 1, medio: "Transferencia" },
      { id: "pp2", socioId: "u7", socioNombre: "Lucía Romero", monto: 45_000, fecha: sumarDias(hoy, -2), meses: 1 },
      { id: "pp3", socioId: "u4", socioNombre: "Tomás Gómez", monto: 90_000, fecha: sumarDias(hoy, -4), meses: 2 },
    ],
  };
}
