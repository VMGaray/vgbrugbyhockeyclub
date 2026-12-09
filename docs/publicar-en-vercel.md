# Publicar la demo en Vercel

Guía paso a paso para dejar la web online con un link para mostrar al club.
Vercel es gratis para este uso (plan **Hobby**) y cada vez que se mergea algo en `main`
la web se actualiza sola.

## Antes de empezar: qué es esta demo

- **Los datos son de ejemplo y viven en la memoria del servidor.** Todavía no hay base de datos.
  En Vercel el servidor "se duerme" cuando nadie entra y arranca de nuevo: ahí todo vuelve
  a los datos de ejemplo. También puede pasar que un cambio cargado en el panel no se vea
  enseguida desde otro celular. Para mostrar la web alcanza; para usarla de verdad hace falta la base de datos.
- En el login, el portal del socio y el panel aparece el aviso **"Versión de prueba"**.
  La web pública (inicio, rugby, hockey, galería) se ve normal.
- Google no la indexa mientras esté en modo demo, así no aparecen datos de ejemplo en búsquedas.
- Usuarios para entrar (también figuran en la pantalla de login):
  - Socio: `socio@vgb.club` / `socio123`
  - Admin: `admin@vgb.club` / `admin123`

## Paso 1: crear la cuenta en Vercel

1. Entrá a <https://vercel.com/signup>.
2. Elegí **Hobby** (el gratuito) y escribí tu nombre.
3. Tocá **Continue with GitHub** y aceptá con tu cuenta de GitHub (VMGaray).

## Paso 2: importar el repositorio

1. Ya adentro, entrá a <https://vercel.com/new>.
2. En **Import Git Repository** buscá `vgbrugbyhockeyclub` y tocá **Import**.
   - Si no aparece, tocá **Adjust GitHub App Permissions** (o "Install"), elegí tu cuenta,
     marcá el repositorio `vgbrugbyhockeyclub` y guardá. Al volver ya va a estar en la lista.
3. En la pantalla **Configure Project**:
   - **Project Name**: por ejemplo `vgb-club` (el link va a quedar `vgb-club.vercel.app`, si está libre).
   - **Framework Preset**: tiene que decir **Next.js** (lo detecta solo).
   - No toques **Root Directory** ni **Build and Output Settings**.

## Paso 3: cargar la variable de entorno

En la misma pantalla, abrí **Environment Variables** y agregá:

| Key (nombre)  | Value (valor) |
| ------------- | ------------- |
| `AUTH_SECRET` | Una clave larga al azar (ver abajo) |

Es la clave con la que se firma el inicio de sesión. Para generarla, abrí
<https://generate-secret.vercel.app/32> y copiá el texto que aparece, o en una terminal:
`openssl rand -base64 32`. No hace falta guardarla en otro lado.

Las otras dos variables de `.env.example` se pueden dejar sin cargar:

- `NEXT_PUBLIC_SITE_URL`: solo cuando el club tenga dominio propio (p. ej. `https://vgbrugbyhockey.com.ar`).
- `NEXT_PUBLIC_MODO_DEMO`: poner `false` recién cuando la web use datos reales.

## Paso 4: publicar

1. Tocá **Deploy**. Tarda uno o dos minutos.
2. Cuando aparezca **Congratulations!**, tocá **Continue to Dashboard**.
3. En **Domains** está el link público (algo como `https://vgb-club.vercel.app`). Ese es el que se comparte.

## Después

- **Actualizaciones**: cada PR mergeado en `main` se publica solo en un par de minutos.
  Cada PR abierto también recibe un link de prueba propio (Vercel lo comenta en GitHub).
- **Cambiar una variable**: Project → **Settings** → **Environment Variables**. Después hay que
  volver a publicar: **Deployments** → los tres puntitos del último → **Redeploy**.
- **Dominio propio** (cuando el club lo compre): Project → **Settings** → **Domains** → **Add**,
  y cargar `NEXT_PUBLIC_SITE_URL` con esa dirección.
- **Si el deploy falla**: en **Deployments** tocá el que está en rojo y copiá las últimas líneas
  del log ("Build Logs") para revisarlas.
