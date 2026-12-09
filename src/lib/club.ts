/**
 * Datos de contacto del club, compartidos por el botón de WhatsApp,
 * el footer y las preguntas frecuentes. Cambiar acá actualiza toda la web.
 * (Vive fuera de los componentes "use client" para poder usarse también
 * desde componentes de servidor.)
 */

/**
 * Número en formato internacional, sin "+", espacios ni guiones (p. ej. "5493546000000").
 * PENDIENTE: cargar el número real. Mientras esté vacío, los links abren WhatsApp
 * para elegir a quién escribir, con el mensaje ya precargado.
 */
export const WHATSAPP_NUMERO = "";
/** Cómo se muestra el contacto en la web (p. ej. "3546 00-0000 - Nombre"). */
export const WHATSAPP_TEXTO = "Escribinos por WhatsApp";
/** Mensaje que aparece precargado en el chat. */
export const WHATSAPP_MENSAJE =
  "¡Hola! Quiero consultar información para sumarme al VGB Rugby y Hockey Club.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`;

export const UBICACION_TEXTO = "Villa General Belgrano, Córdoba";
export const MAPS_URL =
  "https://www.google.com/maps?q=-31.96396300273914,-64.54563969936648";

export const INSTAGRAM_USUARIO = "@vgbrugbyhockeyclub";
export const INSTAGRAM_URL = "https://www.instagram.com/vgbrugbyhockeyclub/";

export type Horario = { dias: string; hora: string; lugar?: string };
export type Categoria = {
  nombre: string;
  edad?: string;
  horarios: Horario[];
  nota?: string;
  entrenadores?: string[];
};
export type Deporte = { nombre: string; descripcion: string; categorias: Categoria[] };

export const deportes: Deporte[] = [
  {
    nombre: "Rugby",
    descripcion: "Formación y competencia para todas las categorías.",
    categorias: [
      {
        nombre: "Rugby Tag",
        edad: "4 a 8 años",
        horarios: [
          { dias: "Miércoles", hora: "16:00 a 17:30 hs", lugar: "Colegio Alemán" },
          { dias: "Sábados", hora: "10:00 a 12:00 hs", lugar: "VGB Rugby y Hockey Club" },
        ],
        nota: "Los sábados en el club también se entrena rugby tradicional.",
      },
      {
        nombre: "Infantiles",
        horarios: [{ dias: "Sábados", hora: "10:00 a 12:00 hs" }],
      },
      {
        nombre: "Juveniles",
        horarios: [{ dias: "Martes y jueves", hora: "19:00 a 21:00 hs" }],
      },
      {
        nombre: "Superior",
        horarios: [{ dias: "Martes y jueves", hora: "21:00 a 23:00 hs" }],
      },
    ],
  },
  {
    nombre: "Hockey",
    descripcion: "Entrenamientos en cancha para todas las categorías.",
    categorias: [
      {
        nombre: "Séptima",
        horarios: [{ dias: "Martes y jueves", hora: "17:00 a 18:00 hs" }],
        entrenadores: ["Kar Toranzo", "Diego Scaccia"],
      },
      {
        nombre: "Sexta y Primera",
        horarios: [{ dias: "Martes y jueves", hora: "18:00 a 19:30 hs" }],
        entrenadores: ["Claudio Tucci"],
      },
    ],
  },
];

/* ───────────────────────── Institucional ───────────────────────── */

/**
 * BORRADOR: textos propuestos para la sección "El club".
 * Revisarlos con la comisión directiva y reemplazarlos por los oficiales.
 */
export const MISION =
  "Formar personas a través del rugby y el hockey, con valores de respeto, compromiso y trabajo en equipo, haciendo del club un lugar de encuentro para las familias del Valle de Calamuchita.";
export const VISION =
  "Ser el club de referencia del valle: con divisiones en todas las edades, un predio propio para entrenar y competir, y una comunidad que sostiene y hace crecer al club.";

export type Valor = { titulo: string; texto: string };
export const valores: Valor[] = [
  { titulo: "Respeto", texto: "Por compañeros, rivales, árbitros y entrenadores, dentro y fuera de la cancha." },
  { titulo: "Compromiso", texto: "Estar en cada entrenamiento y en cada fecha, aunque llueva o haga frío." },
  { titulo: "Equipo", texto: "Nadie juega solo: el esfuerzo de cada uno suma al de todos." },
  { titulo: "Tercer tiempo", texto: "Después del partido compartimos la mesa con el rival. Así se hace club." },
];

/* ───────────────────────── Fixture ───────────────────────── */

export type Partido = {
  deporte: "Rugby" | "Hockey";
  categoria: string;
  /** Formato ISO (AAAA-MM-DD). */
  fecha: string;
  hora?: string;
  rival: string;
  condicion: "Local" | "Visitante";
  lugar?: string;
  /** Solo si ya se jugó, p. ej. "24 - 12". */
  resultado?: string;
};

/**
 * PENDIENTE: fixture de ejemplo para mostrar el diseño.
 * Cargar acá las fechas reales de cada torneo (o, más adelante, desde el panel admin).
 */
export const FIXTURE_PROVISORIO = true;
export const fixture: Partido[] = [
  { deporte: "Rugby", categoria: "Superior", fecha: "2027-03-13", hora: "16:00", rival: "Rival a confirmar", condicion: "Local", lugar: "VGB Rugby y Hockey Club" },
  { deporte: "Rugby", categoria: "Juveniles", fecha: "2027-03-20", hora: "11:00", rival: "Rival a confirmar", condicion: "Visitante" },
  { deporte: "Rugby", categoria: "Superior", fecha: "2027-03-27", hora: "16:00", rival: "Rival a confirmar", condicion: "Visitante" },
  { deporte: "Hockey", categoria: "Primera", fecha: "2027-03-14", hora: "15:00", rival: "Rival a confirmar", condicion: "Local", lugar: "VGB Rugby y Hockey Club" },
  { deporte: "Hockey", categoria: "Sexta", fecha: "2027-03-21", hora: "10:30", rival: "Rival a confirmar", condicion: "Visitante" },
  { deporte: "Hockey", categoria: "Séptima", fecha: "2027-03-28", hora: "10:00", rival: "Rival a confirmar", condicion: "Local", lugar: "VGB Rugby y Hockey Club" },
];

/* ───────────────────────── Novedades ───────────────────────── */

export type Novedad = {
  titulo: string;
  resumen: string;
  fecha: string; // ISO
  etiqueta: "Club" | "Rugby" | "Hockey" | "Socios";
  foto: string;
  url?: string;
};

/**
 * PENDIENTE: novedades de ejemplo. Reemplazar por las reales
 * (más adelante se cargarán desde el panel de administración).
 */
export const novedades: Novedad[] = [
  {
    titulo: "Llegó la nueva indumentaria del club",
    resumen: "Camisetas de juego y de entrenamiento con los colores de siempre. Consultá talles y precios en la secretaría.",
    fecha: "2026-12-01",
    etiqueta: "Club",
    foto: "/fotos/camiseta-1.jpg",
  },
  {
    titulo: "Rugby Tag: abrimos inscripciones para chicos de 4 a 8 años",
    resumen: "Miércoles en el Colegio Alemán y sábados en el club. La primera clase es para probar, sin compromiso.",
    fecha: "2026-11-20",
    etiqueta: "Rugby",
    foto: "/fotos/rugby.jpg",
  },
  {
    titulo: "Hockey suma entrenamientos para Séptima",
    resumen: "Martes y jueves de 17 a 18 hs, con Kar Toranzo y Diego Scaccia al frente del grupo.",
    fecha: "2026-11-10",
    etiqueta: "Hockey",
    foto: "/fotos/hockey.jpg",
  },
];

/** Fecha ISO → "13 mar 2027". Sin Date para que el render sea idéntico en servidor y cliente. */
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export function formatearFecha(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  return { dia: String(d), mes: MESES[m - 1], anio: String(a), corta: `${d} ${MESES[m - 1]} ${a}` };
}

/* ───────────────────────── Ubicación ───────────────────────── */

export const COORDENADAS = { lat: -31.96396300273914, lng: -64.54563969936648 };
/** Mapa embebido de Google sin API key. */
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${COORDENADAS.lat},${COORDENADAS.lng}&z=15&output=embed`;

/** Secciones de la home: navbar, menú mobile y footer. */
export const enlacesSecciones = [
  { href: "#club", label: "El club" },
  { href: "#deportes", label: "Deportes" },
  { href: "#horarios", label: "Horarios" },
  { href: "#fixture", label: "Fixture" },
  { href: "#novedades", label: "Novedades" },
  { href: "#ubicacion", label: "Ubicación" },
] as const;

/* ───────────────────────── Cuota y pagos ───────────────────────── */

/** PENDIENTE: valor real de la cuota social mensual, en pesos. */
export const CUOTA_MENSUAL = 45_000;

/**
 * PENDIENTE: datos reales para transferir. Mientras estén vacíos,
 * el portal del socio indica pedirlos en la secretaría.
 */
export const DATOS_TRANSFERENCIA = {
  alias: "",
  cbu: "",
  titular: "VGB Rugby y Hockey Club",
};
