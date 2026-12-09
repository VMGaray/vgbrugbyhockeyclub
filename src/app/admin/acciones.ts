"use server";

/**
 * Server Actions del panel admin. Todas verifican el rol (exigirAdmin) porque
 * cualquiera puede invocar una acción por HTTP, y después invalidan lo que cambió:
 * `updateTag` para la web pública y `refresh` para la pantalla del panel.
 */
import { refresh, updateTag } from "next/cache";
import { exigirAdmin } from "@/lib/auth/sesion";
import { ETIQUETAS } from "@/lib/datos/publico";
import { repo } from "@/lib/datos/repositorio";
import { esFechaISO } from "@/lib/datos/fechas";
import { ROLES_PLANTEL } from "@/lib/datos/tipos";
import type { CategoriaProducto, EtiquetaFoto, EstadoPedido, EstadoReserva, RolPlantel, TipoMencion, TurnoQuincho } from "@/lib/datos/tipos";
import type { Novedad, Partido } from "@/lib/club";

export type Resultado = { ok?: boolean; error?: string };

const texto = (fd: FormData, campo: string) => String(fd.get(campo) ?? "").trim();
const opcional = (fd: FormData, campo: string) => texto(fd, campo) || undefined;

class ErrorValidacion extends Error {}
function exigir(condicion: unknown, mensaje: string): asserts condicion {
  if (!condicion) throw new ErrorValidacion(mensaje);
}

/** Envuelve cada acción: permisos, validación y mensajes de error legibles. */
async function ejecutar(tarea: () => Promise<void>, etiquetas: string[] = []): Promise<Resultado> {
  try {
    await exigirAdmin();
    await tarea();
  } catch (e) {
    return { error: e instanceof Error ? e.message : "No se pudo guardar. Probá de nuevo." };
  }
  for (const t of etiquetas) updateTag(t);
  refresh();
  return { ok: true };
}

/* ───────────── Novedades ───────────── */

const ETIQUETAS_NOVEDAD: Novedad["etiqueta"][] = ["Club", "Rugby", "Hockey", "Socios"];

export async function guardarNovedad(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const etiqueta = texto(fd, "etiqueta") as Novedad["etiqueta"];
    const datos = {
      titulo: texto(fd, "titulo"),
      resumen: texto(fd, "resumen"),
      fecha: texto(fd, "fecha"),
      etiqueta,
      foto: texto(fd, "foto") || "/fotoclubaerea.jpg",
      url: opcional(fd, "url"),
    };
    exigir(datos.titulo.length >= 4, "El título es muy corto.");
    exigir(datos.resumen.length >= 10, "Escribí un resumen de al menos 10 caracteres.");
    exigir(esFechaISO(datos.fecha), "La fecha no es válida.");
    exigir(ETIQUETAS_NOVEDAD.includes(etiqueta), "Elegí una etiqueta.");
    exigir(!datos.url || /^https?:\/\//.test(datos.url), "El link tiene que empezar con http:// o https://");
    exigir(datos.foto.startsWith("/") && !datos.foto.startsWith("//"), "La foto tiene que ser una ruta de la carpeta public, p. ej. /fotos/rugby.jpg");
    await repo.guardarNovedad(datos, opcional(fd, "id"));
  }, [ETIQUETAS.novedades]);
}

export async function borrarNovedad(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarNovedad(id), [ETIQUETAS.novedades]);
}

/* ───────────── Fixture ───────────── */

export async function guardarPartido(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const deporte = texto(fd, "deporte") as Partido["deporte"];
    const condicion = texto(fd, "condicion") as Partido["condicion"];
    const datos = {
      deporte,
      categoria: texto(fd, "categoria"),
      fecha: texto(fd, "fecha"),
      hora: opcional(fd, "hora"),
      rival: texto(fd, "rival"),
      condicion,
      lugar: opcional(fd, "lugar"),
      resultado: opcional(fd, "resultado"),
    };
    exigir(deporte === "Rugby" || deporte === "Hockey", "Elegí el deporte.");
    exigir(condicion === "Local" || condicion === "Visitante", "Elegí si es local o visitante.");
    exigir(datos.categoria, "Indicá la categoría.");
    exigir(datos.rival, "Indicá el rival.");
    exigir(esFechaISO(datos.fecha), "La fecha no es válida.");
    await repo.guardarPartido(datos, opcional(fd, "id"));
  }, [ETIQUETAS.fixture]);
}

export async function borrarPartido(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarPartido(id), [ETIQUETAS.fixture]);
}

/* ───────────── Horarios (categorías) ───────────── */

export async function guardarCategoria(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const dias = fd.getAll("dias").map(String);
    const horas = fd.getAll("hora").map(String);
    const lugares = fd.getAll("lugar").map(String);
    const horarios = dias
      .map((d, i) => ({ dias: d.trim(), hora: (horas[i] ?? "").trim(), lugar: lugares[i]?.trim() || undefined }))
      .filter((h) => h.dias || h.hora);
    exigir(horarios.every((h) => h.dias && h.hora), "Cada horario necesita días y hora.");
    exigir(horarios.length > 0, "Agregá al menos un horario.");

    const entrenadores = texto(fd, "entrenadores")
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean);
    const datos = {
      nombre: texto(fd, "nombre"),
      edad: opcional(fd, "edad"),
      nota: opcional(fd, "nota"),
      entrenadores: entrenadores.length ? entrenadores : undefined,
      horarios,
    };
    exigir(datos.nombre, "Indicá el nombre de la categoría.");
    await repo.guardarCategoria(texto(fd, "deporte"), datos, opcional(fd, "id"));
  }, [ETIQUETAS.deportes]);
}

export async function borrarCategoria(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarCategoria(id), [ETIQUETAS.deportes]);
}

/* ───────────── Sponsors ───────────── */

export async function guardarSponsor(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const datos = { nombre: texto(fd, "nombre"), logo: opcional(fd, "logo"), url: opcional(fd, "url") };
    exigir(datos.nombre, "Indicá el nombre del sponsor.");
    exigir(!datos.url || /^https?:\/\//.test(datos.url), "El link tiene que empezar con http:// o https://");
    exigir(!datos.logo || (datos.logo.startsWith("/") && !datos.logo.startsWith("//")), "El logo tiene que ser una ruta de la carpeta public, p. ej. /sponsors/panaderia.png");
    await repo.guardarSponsor(datos, opcional(fd, "id"));
  }, [ETIQUETAS.sponsors]);
}

export async function borrarSponsor(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarSponsor(id), [ETIQUETAS.sponsors]);
}

/* ───────────── Quincho ───────────── */

export async function crearReserva(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const socio = await repo.obtenerUsuario(texto(fd, "socioId"));
    const turno = texto(fd, "turno") as TurnoQuincho;
    const personas = Number(texto(fd, "personas"));
    const fecha = texto(fd, "fecha");
    exigir(socio, "Elegí el socio.");
    exigir(esFechaISO(fecha), "La fecha no es válida.");
    exigir(turno === "Mediodía" || turno === "Noche", "Elegí el turno.");
    exigir(Number.isInteger(personas) && personas > 0 && personas <= 200, "La cantidad de personas no es válida.");
    await repo.crearReserva({
      socioId: socio.id,
      socioNombre: socio.nombre,
      fecha,
      turno,
      personas,
      motivo: opcional(fd, "motivo"),
      estado: "pendiente",
    });
  });
}

export async function cambiarEstadoReserva(id: string, estado: EstadoReserva): Promise<Resultado> {
  return ejecutar(() => repo.cambiarEstadoReserva(id, estado));
}

export async function borrarReserva(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarReserva(id));
}

/* ───────────── Cuotas ───────────── */

export async function registrarPago(socioId: string, meses: number): Promise<Resultado> {
  return ejecutar(async () => {
    exigir(Number.isInteger(meses) && meses >= 1 && meses <= 12, "Cantidad de meses inválida.");
    await repo.registrarPago(socioId, meses);
  });
}

export async function aprobarPago(id: string): Promise<Resultado> {
  return ejecutar(() => repo.aprobarPago(id));
}

export async function rechazarPago(id: string): Promise<Resultado> {
  return ejecutar(() => repo.rechazarPago(id));
}

/* ───────────── Menciones y premios ───────────── */

const TIPOS_MENCION: TipoMencion[] = ["Premio", "Mención", "Convocatoria", "Logro"];

export async function guardarMencion(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const socio = await repo.obtenerUsuario(texto(fd, "socioId"));
    const tipo = texto(fd, "tipo") as TipoMencion;
    const datos = {
      socioId: socio?.id ?? "",
      socioNombre: socio?.nombre ?? "",
      tipo,
      titulo: texto(fd, "titulo"),
      detalle: opcional(fd, "detalle"),
      fecha: texto(fd, "fecha"),
    };
    exigir(socio, "Elegí el socio.");
    exigir(TIPOS_MENCION.includes(tipo), "Elegí el tipo.");
    exigir(datos.titulo.length >= 3, "El título es muy corto.");
    exigir(esFechaISO(datos.fecha), "La fecha no es válida.");
    await repo.guardarMencion(datos, opcional(fd, "id"));
  });
}

export async function borrarMencion(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarMencion(id));
}

/* ───────────── Tienda ───────────── */

const CATEGORIAS_PRODUCTO: CategoriaProducto[] = ["Juego", "Entrenamiento", "Abrigo", "Accesorios"];

export async function guardarProducto(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const categoria = texto(fd, "categoria") as CategoriaProducto;
    const precio = Number(texto(fd, "precio"));
    const datos = {
      nombre: texto(fd, "nombre"),
      descripcion: texto(fd, "descripcion"),
      precio,
      categoria,
      foto: opcional(fd, "foto"),
      talles: texto(fd, "talles")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      disponible: fd.get("disponible") === "on",
    };
    exigir(datos.nombre.length >= 3, "El nombre es muy corto.");
    exigir(CATEGORIAS_PRODUCTO.includes(categoria), "Elegí la categoría.");
    exigir(Number.isInteger(precio) && precio > 0, "El precio tiene que ser un número entero mayor a cero.");
    exigir(!datos.foto || (datos.foto.startsWith("/") && !datos.foto.startsWith("//")), "La foto tiene que ser una ruta de la carpeta public, p. ej. /fotos/buzo.jpg");
    await repo.guardarProducto(datos, opcional(fd, "id"));
  });
}

export async function borrarProducto(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarProducto(id));
}

export async function cambiarEstadoPedido(id: string, estado: EstadoPedido): Promise<Resultado> {
  return ejecutar(() => repo.cambiarEstadoPedido(id, estado));
}

/* ───────────── Galería ───────────── */

const ETIQUETAS_FOTO: EtiquetaFoto[] = ["Club", "Rugby", "Hockey"];
const rutaPublica = (ruta: string) => ruta.startsWith("/") && !ruta.startsWith("//") && !ruta.includes("..");
const entero = (fd: FormData, campo: string) => {
  const n = Number(texto(fd, campo));
  return Number.isInteger(n) && n > 0 ? n : undefined;
};

export async function guardarFoto(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const etiqueta = texto(fd, "etiqueta") as EtiquetaFoto;
    const datos = {
      src: texto(fd, "src"),
      alt: texto(fd, "alt"),
      album: texto(fd, "album"),
      etiqueta,
      fecha: texto(fd, "fecha"),
      credito: opcional(fd, "credito"),
      ancho: entero(fd, "ancho"),
      alto: entero(fd, "alto"),
      destacada: fd.get("destacada") === "on",
    };
    exigir(rutaPublica(datos.src), "La foto tiene que ser una ruta de la carpeta public, p. ej. /fotos/galeria/partido.jpg");
    exigir(/\.(jpe?g|png|webp|avif)$/i.test(datos.src), "La foto tiene que ser .jpg, .png, .webp o .avif.");
    exigir(datos.alt.length >= 10, "Describí qué se ve en la foto (al menos 10 caracteres): lo usan los lectores de pantalla.");
    exigir(datos.album, "Indicá el álbum (partido o evento).");
    exigir(ETIQUETAS_FOTO.includes(etiqueta), "Elegí si la foto es de Rugby, Hockey o del Club.");
    exigir(esFechaISO(datos.fecha), "La fecha no es válida.");
    await repo.guardarFoto(datos, opcional(fd, "id"));
  }, [ETIQUETAS.fotos]);
}

export async function borrarFoto(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarFoto(id), [ETIQUETAS.fotos]);
}

/* ───────────── Plantel ───────────── */

export async function guardarIntegrante(_p: Resultado, fd: FormData): Promise<Resultado> {
  return ejecutar(async () => {
    const deporte = texto(fd, "deporte");
    const rol = texto(fd, "rol") as RolPlantel;
    exigir(deporte === "Rugby" || deporte === "Hockey", "Elegí el deporte.");
    const datos = {
      deporte: deporte as "Rugby" | "Hockey",
      categoria: texto(fd, "categoria"),
      nombre: texto(fd, "nombre"),
      rol,
      puesto: opcional(fd, "puesto"),
    };
    exigir(datos.categoria, "Indicá la categoría.");
    exigir(datos.nombre.length >= 2, "Indicá el nombre.");
    exigir(ROLES_PLANTEL.includes(rol), "Elegí el rol.");
    await repo.guardarIntegrante(datos, opcional(fd, "id"));
  }, [ETIQUETAS.plantel]);
}

export async function borrarIntegrante(id: string): Promise<Resultado> {
  return ejecutar(() => repo.borrarIntegrante(id), [ETIQUETAS.plantel]);
}
