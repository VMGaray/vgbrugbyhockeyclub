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
