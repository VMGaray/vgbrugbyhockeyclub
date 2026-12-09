/**
 * Datos iniciales de la demo. Novedades, fixture y horarios salen de src/lib/club.ts
 * (lo mismo que ya mostraba la home); socios, sponsors, reservas y pagos son inventados.
 */
import { deportes, fixture, novedades } from "@/lib/club";
import { CREDENCIALES_DEMO } from "./demo";
import { hoyISO, sumarDias } from "./fechas";
import type {
  DeporteItem,
  NovedadItem,
  PagoPendiente,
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
};


type SocioSemilla = [nombre: string, deporte: Usuario["deporte"], categoria: string, venceEnDias: number];

const sociosSemilla: SocioSemilla[] = [
  ["Sofía Martínez", "Hockey", "Primera", 22],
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
  }));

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

  let cat = 0;
  return {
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
    pagosPendientes: [
      { id: "pp1", socioId: "u2", socioNombre: "Juan Pérez", monto: 45_000, fecha: sumarDias(hoy, -1), meses: 1 },
      { id: "pp2", socioId: "u7", socioNombre: "Lucía Romero", monto: 45_000, fecha: sumarDias(hoy, -2), meses: 1 },
      { id: "pp3", socioId: "u4", socioNombre: "Tomás Gómez", monto: 90_000, fecha: sumarDias(hoy, -4), meses: 2 },
    ],
  };
}
