# Portal del socio

## Cómo probarlo

1. `npm install` (se sumó la librería `qrcode`) y `npm run dev`.
2. Abrir <http://localhost:3000/login> y tocar **Socio** (socio@vgb.club / socio123).
3. Para ver lo que hizo el socio del lado de la comisión: cerrar sesión y entrar con **Admin**.

> Igual que el panel admin, los datos viven en memoria: al reiniciar `npm run dev` vuelven a los de ejemplo.

## Secciones

| Ruta | Qué hace |
| --- | --- |
| `/socio` | Inicio: aviso de pago, carnet digital con QR, resumen de cuota, quincho, próximo partido de su deporte y logros |
| `/socio/cuota` | Estado y vencimiento, cómo pagar, **informar un pago** (queda en revisión), historial de pagos |
| `/socio/quincho` | Calendario con la disponibilidad real de cada turno, pedido de reserva, mis reservas (cancelar) |
| `/socio/tienda` | Catálogo con filtros, talles, carrito (se guarda en el navegador) y pedido. Sin pago online: se paga al retirar |
| `/socio/avisos` | Todos los avisos, filtro "Sin leer", marcar uno o todos como leídos. La **campanita** del encabezado muestra el contador y los últimos 6 |
| `/socio/perfil` | Carnet con QR, datos personales, editar email/teléfono, apto médico, menciones y premios |

## Cómo se conecta con el panel admin

Todo usa la misma capa de datos (`src/lib/datos/repositorio.ts`):

- **Pago informado** por el socio → aparece en `/admin` (Pagos para aprobar). Al aprobarlo se extiende la cuota y se suma al historial del socio.
- **Reserva del quincho** → aparece en `/admin/quincho`. Si la comisión la confirma, ese turno se ve "Reservado" para el resto.
- **Pedido de la tienda** → `/admin/tienda` (Recibido → Listo para retirar → Entregado). El catálogo también se edita ahí.
- **Menciones y premios** → se cargan en `/admin/menciones` y cada socio ve las suyas en su perfil.

## Avisos (campanita)

- **Comunicados**: la comisión los manda desde `/admin/avisos` a todos, a Rugby, a Hockey o a un socio. Si se marca *Importante*, se destaca arriba del inicio del portal hasta que el socio lo lee. En el panel se ve cuántos lo leyeron.
- **Automáticos** (no hay que escribirlos): cuota por vencer (10 días antes) o vencida, pago acreditado o rechazado, reserva del quincho confirmada o rechazada, pedido listo o cancelado, nueva mención y apto médico por vencer o vencido.
- La campanita consulta cada 60 segundos si hay avisos nuevos (solo con la pestaña a la vista).
- Por ahora no se manda email ni notificación al celular: se ven solo dentro del portal. Las reglas están en `src/lib/datos/avisos.ts`.

## Datos provisorios para reemplazar

- `src/lib/club.ts`: `CUOTA_MENSUAL` (valor de la cuota) y `DATOS_TRANSFERENCIA` (alias/CBU; vacío = "pedilo en la secretaría").
- `src/lib/datos/semilla.ts`: productos y precios de la tienda, menciones, pagos y avisos de ejemplo (la cena de fin de año, el cambio de horario, etc.).

## Capturas

![Inicio del portal](capturas/socio-inicio.jpg)
![Cuota](capturas/socio-cuota.jpg)
![Quincho](capturas/socio-quincho.jpg)
![Tienda](capturas/socio-tienda.jpg)
![Perfil](capturas/socio-perfil.jpg)
![Mobile](capturas/socio-mobile.jpg)
