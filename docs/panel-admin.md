# Panel admin y login

## Cómo probarlo

1. `npm run dev` y abrir <http://localhost:3000/login>.
2. Botón **Admin** (admin@vgb.club / admin123) → panel en `/admin`.
3. Botón **Socio** (socio@vgb.club / socio123) → portal en `/socio`. Un socio que entra a `/admin` vuelve a su portal.

Lo que se carga en Novedades, Fixture, Horarios y Sponsors aparece en la home al instante.

> Los datos viven **en memoria**: al reiniciar `npm run dev` vuelven a los de ejemplo
> (`src/lib/datos/semilla.ts`). Es una demo para probar el flujo antes de elegir una base de datos.

## Secciones

| Ruta | Qué hace |
| --- | --- |
| `/admin` | Resumen: socios, morosidad, pagos para aprobar (aprobar/rechazar) y próximas reservas |
| `/admin/socios` | Listado con filtro Al día / Vencida, búsqueda, filtro por deporte, exportar CSV, registrar pago (+1 mes) |
| `/admin/novedades` | Alta, edición y baja de novedades |
| `/admin/fixture` | Fechas por deporte, próximas y jugadas, con resultado |
| `/admin/horarios` | Categorías, entrenadores y horarios (alimentan deportes, agenda semanal y FAQ) |
| `/admin/quincho` | Reservas: confirmar, rechazar, crear; no deja confirmar dos el mismo día y turno |
| `/admin/tienda` | Pedidos de indumentaria de los socios (preparar, entregar, cancelar) y catálogo de productos |
| `/admin/menciones` | Premios, convocatorias y logros de cada socio (los ve en su perfil) |
| `/admin/sponsors` | Sponsors de la cinta "Nos acompañan" |

## Cómo está armado

- `src/lib/datos/tipos.ts`: el modelo (Usuario, Novedad, Partido, Sponsor, ReservaQuincho…).
- `src/lib/datos/repositorio.ts`: interfaz `RepositorioClub` + implementación en memoria.
- `src/lib/datos/publico.ts`: lecturas cacheadas para la home (`"use cache"` + `cacheTag`).
- `src/app/admin/acciones.ts`: Server Actions. Cada una verifica rol admin, valida y llama a `updateTag` para refrescar la home.
- `src/lib/auth/`: sesión en cookie firmada (HMAC). `src/proxy.ts` protege `/admin` y `/socio`, y cada página/acción vuelve a verificar.

## Conectar una base de datos real

1. Elegir proveedor (recomendado para empezar: **Supabase**, que trae base Postgres + login + storage para fotos).
2. Crear tablas con la forma de `tipos.ts`.
3. Escribir `repoSupabase` que cumpla `RepositorioClub` y cambiar la última línea de `repositorio.ts`:
   `export const repo: RepositorioClub = repoSupabase;`
4. Reemplazar el login demo de `src/lib/auth/acciones.ts` por el del proveedor (y borrar contraseñas de la semilla y `src/lib/datos/demo.ts`).
5. Definir `AUTH_SECRET` (texto largo al azar) en `.env.local` y en el hosting.

Pendiente para más adelante: subir fotos/logos desde el panel (hoy se escribe la ruta de un archivo en `public/`) y adjuntar el comprobante de pago como archivo. El portal del socio está documentado en [portal-socio.md](portal-socio.md).

## Capturas

![Resumen](capturas/admin-resumen.jpg)
![Socios filtrados por cuota vencida](capturas/admin-socios.jpg)
![Formulario de nueva fecha](capturas/admin-dialogo.jpg)
