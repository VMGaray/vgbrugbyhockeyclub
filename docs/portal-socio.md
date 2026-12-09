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
| `/socio/perfil` | Carnet con QR, datos personales, editar email/teléfono, apto médico, menciones y premios |

## Cómo se conecta con el panel admin

Todo usa la misma capa de datos (`src/lib/datos/repositorio.ts`):

- **Pago informado** por el socio → aparece en `/admin` (Pagos para aprobar). Al aprobarlo se extiende la cuota y se suma al historial del socio.
- **Reserva del quincho** → aparece en `/admin/quincho`. Si la comisión la confirma, ese turno se ve "Reservado" para el resto.
- **Pedido de la tienda** → `/admin/tienda` (Recibido → Listo para retirar → Entregado). El catálogo también se edita ahí.
- **Menciones y premios** → se cargan en `/admin/menciones` y cada socio ve las suyas en su perfil.

## Datos provisorios para reemplazar

- `src/lib/club.ts`: `CUOTA_MENSUAL` (valor de la cuota) y `DATOS_TRANSFERENCIA` (alias/CBU; vacío = "pedilo en la secretaría").
- `src/lib/datos/semilla.ts`: productos y precios de la tienda, menciones y pagos de ejemplo.

## Capturas

![Inicio del portal](capturas/socio-inicio.jpg)
![Cuota](capturas/socio-cuota.jpg)
![Quincho](capturas/socio-quincho.jpg)
![Tienda](capturas/socio-tienda.jpg)
![Perfil](capturas/socio-perfil.jpg)
![Mobile](capturas/socio-mobile.jpg)
