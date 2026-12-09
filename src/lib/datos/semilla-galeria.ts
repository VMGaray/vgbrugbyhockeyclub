/**
 * Fotos y plantel con los que arranca la demo.
 *
 * FOTOS: son reales, del Drive del club (optimizadas a 1600 px y sin datos de ubicación).
 * PENDIENTE: revisar nombres de álbum y fechas (se tomaron de cuándo se subieron al Drive)
 * y confirmar que las familias de las jugadoras menores están de acuerdo con publicarlas.
 *
 * PLANTEL: entrenadores de hockey reales (los de src/lib/club.ts); el resto son
 * NOMBRES DE EJEMPLO para ver el diseño. Se reemplazan desde /admin/plantel.
 */
import type { FotoGaleria, Integrante } from "./tipos";

const LUCIANA = "Luciana Fotografía (@lucianafotografia___)";
const PABLO = "Pablo Pereyra Fotografía";

type F = [archivo: string, alt: string, ancho: number, alto: number, destacada?: boolean];

function album(
  etiqueta: FotoGaleria["etiqueta"],
  nombre: string,
  fecha: string,
  credito: string | undefined,
  fotos: F[],
): FotoGaleria[] {
  return fotos.map(([archivo, alt, ancho, alto, destacada]) => ({
    id: `f-${archivo}`,
    src: `/fotos/galeria/${archivo}.jpg`,
    alt,
    album: nombre,
    etiqueta,
    fecha,
    credito,
    ancho,
    alto,
    destacada,
  }));
}

export const fotosSemilla: FotoGaleria[] = [
  ...album("Club", "Presentación de las camisetas", "2026-08-21", PABLO, [
    ["camisetas-rugby-hockey-grupo", "Jugadores de rugby y jugadoras de hockey del club posan juntos con las camisetas nuevas, con las sierras de fondo", 1600, 1067, true],
    ["camisetas-hockey-trio", "Tres jugadoras de hockey con la camiseta nueva, frente a los palos de rugby", 1600, 1067],
    ["camisetas-hockey-duo", "Dos jugadoras de hockey espalda con espalda con la camiseta nueva, a contraluz", 1600, 1067],
    ["camisetas-hockey-retrato", "Jugadora de hockey con la camiseta nueva del club", 1066, 1600],
  ]),
  ...album("Rugby", "Superior de local", "2025-08-14", LUCIANA, [
    ["rugby-line", "Line out en el predio del club: un jugador de VGB salta a disputar la pelota", 1600, 1067, true],
    ["rugby-corrida", "Jugador de VGB con casco corre con la pelota hacia el ingoal", 1067, 1600, true],
    ["rugby-ataque", "Jugador de VGB lleva la pelota y busca a quién pasarla", 1067, 1600],
    ["rugby-patada-a-los-palos", "El número 7 de VGB se prepara para patear a los palos", 1600, 1067],
    ["rugby-patada-1", "Jugador de VGB por patear, con las sierras de fondo", 1067, 1600],
    ["rugby-forward", "Forward de VGB espera la jugada con las manos en las rodillas", 1067, 1600],
    ["rugby-jugador-2", "Jugador de VGB en la cancha, con el monte de fondo", 1600, 1067],
    ["rugby-jugador-1", "Jugador de VGB durante el partido", 1067, 1600],
    ["rugby-jugador-3", "Jugador de VGB camina hacia la próxima formación", 1067, 1600],
    ["rugby-casco", "Jugador de VGB con casco vuelve a su posición", 1067, 1600],
  ]),
  ...album("Hockey", "Hockey en el club", "2026-06-22", LUCIANA, [
    ["hockey-conduccion", "Jugadora de VGB conduce la bocha en la cancha de césped del club", 1600, 1067, true],
    ["hockey-numero-10", "La número 10 de VGB, de espaldas, avanza con la bocha", 1600, 1067],
  ]),
  ...album("Hockey", "Encuentro de visitante", "2026-08-24", undefined, [
    ["hockey-plantel-formado", "El plantel de hockey formado en fila antes del partido", 1529, 1600, true],
    ["hockey-charla-tecnica", "La entrenadora habla con el equipo en ronda antes de salir a la cancha", 1600, 1067],
    ["hockey-quite", "Jugadora de VGB intenta quitarle la bocha a una rival", 1600, 1330],
  ]),
  ...album("Hockey", "Séptima de visitante", "2026-08-26", undefined, [
    ["hockey-septima-partido-1", "Jugadora de Séptima de VGB controla la bocha entre dos rivales", 1600, 1462],
    ["hockey-septima-ataque", "Séptima de VGB ataca el arco rival dentro del área", 1600, 1433],
    ["hockey-septima-arquera", "Jugadora de VGB remata frente a la arquera rival", 1600, 1512],
    ["hockey-septima-partido-2", "Jugadoras de Séptima de VGB corren detrás de la bocha", 1439, 1600],
  ]),
];

type P = [categoria: string, nombre: string, rol: Integrante["rol"], puesto?: string];

function plantel(deporte: Integrante["deporte"], filas: P[]): Integrante[] {
  return filas.map(([categoria, nombre, rol, puesto], i) => ({
    id: `pl-${deporte[0].toLowerCase()}${i + 1}`,
    deporte,
    categoria,
    nombre,
    rol,
    puesto,
  }));
}

export const plantelSemilla: Integrante[] = [
  ...plantel("Hockey", [
    // Reales (de los horarios del club).
    ["Séptima", "Kar Toranzo", "Entrenador/a"],
    ["Séptima", "Diego Scaccia", "Entrenador/a"],
    ["Sexta y Primera", "Claudio Tucci", "Entrenador/a"],
    // Ejemplo.
    ["Sexta y Primera", "Jugadora de ejemplo", "Capitán/a", "Volante"],
    ["Sexta y Primera", "Jugadora de ejemplo", "Jugador/a", "Arquera"],
    ["Sexta y Primera", "Jugadora de ejemplo", "Jugador/a", "Defensora"],
    ["Sexta y Primera", "Jugadora de ejemplo", "Jugador/a", "Delantera"],
  ]),
  ...plantel("Rugby", [
    ["Superior", "Entrenador a confirmar", "Entrenador/a"],
    ["Superior", "Jugador de ejemplo", "Capitán/a", "Medio scrum"],
    ["Superior", "Jugador de ejemplo", "Jugador/a", "Pilar"],
    ["Superior", "Jugador de ejemplo", "Jugador/a", "Hooker"],
    ["Superior", "Jugador de ejemplo", "Jugador/a", "Segunda línea"],
    ["Superior", "Jugador de ejemplo", "Jugador/a", "Apertura"],
    ["Superior", "Jugador de ejemplo", "Jugador/a", "Wing"],
    ["Juveniles", "Entrenador a confirmar", "Entrenador/a"],
    ["Rugby Tag", "Entrenador a confirmar", "Entrenador/a"],
  ]),
];
