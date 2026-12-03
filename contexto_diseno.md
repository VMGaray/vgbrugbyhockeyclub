# Contexto técnico para rediseño — club-os (VGB Rugby y Hockey Club)

> Generado automáticamente desde el repositorio (rama `main`, commit `07ae99f`). Código copiado completo, sin omitir clases de Tailwind.

## Notas clave del stack

- **Next.js 16.4.6** (App Router, `src/app/`) con `cacheComponents: true` y `partialPrefetching: true` en `next.config.ts`. Esta versión tiene cambios incompatibles con versiones anteriores de Next (ver `AGENTS.md`).
- **React 19.3.0**.
- **Tailwind CSS v4**: **no existe `tailwind.config.*` ni `postcss.config.*`**. La configuración (tema, tokens, fuentes) vive en `globals.css` vía `@import "tailwindcss"` / `@theme`, y se compila con el loader `@tailwindcss/turbopack` declarado en `next.config.ts`.
- **Animaciones**: `motion` (^14, sucesor de framer-motion; import desde `motion/react`).
- **Íconos**: `lucide-react` + un ícono propio de Instagram (`src/components/icons/InstagramIcon.tsx`).
- No hay librerías 3D instaladas (three.js / R3F, etc.).
- Alias de import: `@/*` → `src/*`.

## 1. Estructura de carpetas

### `src/`

```
  src/app/admin/page.tsx
  src/app/apple-icon.png
  src/app/globals.css
  src/app/icon.png
  src/app/layout.tsx
  src/app/page.tsx
  src/app/socio/page.tsx
  src/components/admin/StatCard.tsx
  src/components/Escudo.tsx
  src/components/FaqAccordion.tsx
  src/components/FondoClub.tsx
  src/components/home/Hero.tsx
  src/components/home/PaloHockey.tsx
  src/components/home/PelotaRugby.tsx
  src/components/icons/InstagramIcon.tsx
  src/components/layout/AdminNav.tsx
  src/components/layout/BottomNav.tsx
  src/components/layout/Navbar.tsx
  src/components/Preloader.tsx
  src/components/Reveal.tsx
  src/components/socio/DigitalCredential.tsx
  src/components/SponsorsMarquee.tsx
  src/components/WhatsAppButton.tsx
  src/lib/club.ts
```

### `public/`

```
  escudo.jpg                 4081 bytes
  escudo1.png               20090 bytes
  file.svg                    391 bytes
  fotoclubaerea.jpg        137125 bytes
  globe.svg                  1035 bytes
  next.svg                   1375 bytes
  vercel.svg                  128 bytes
  window.svg                  385 bytes
```

Además, `src/app/icon.png` y `src/app/apple-icon.png` son los favicons (convención de archivos de Next).

## 2. Dependencias


### `package.json`

```json
{
  "name": "club-os",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "lucide-react": "^1.66.0",
    "motion": "^14.14.0",
    "next": "16.4.6",
    "react": "19.3.0",
    "react-dom": "19.3.0"
  },
  "devDependencies": {
    "@tailwindcss/turbopack": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.4.6",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}

```

### `next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

```

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}

```

## 3. Configuración de estilos y fuentes

> No existe `tailwind.config.*` (Tailwind v4 se configura en CSS).

### `src/app/globals.css`

```css
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);

  /* Carrusel de sponsors: la lista va duplicada, -50% = una copia completa */
  --animate-marquee: marquee 30s linear infinite;
  @keyframes marquee {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
}

/* Preloader ya visto en esta sesión: no se pinta (ver script en layout.tsx) */
html[data-preloader-visto] #preloader {
  display: none;
}

```

### `src/app/layout.tsx`

```tsx
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import BottomNav from "@/components/layout/BottomNav";
import Preloader, { PRELOADER_KEY } from "@/components/Preloader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Club OS",
  description: "Gestión del club de rugby y hockey",
};

export const viewport: Viewport = {
  themeColor: "black",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Oculta el preloader antes del primer pintado si ya se vio en esta sesión */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${PRELOADER_KEY}")==="1")document.documentElement.dataset.preloaderVisto=""}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full bg-gray-100 text-black">
        <Preloader />
        <div className="min-h-screen w-full bg-gray-50">{children}</div>
        <Suspense fallback={null}>
          <BottomNav />
        </Suspense>
      </body>
    </html>
  );
}

```

## 4. Landing pública (`/`)

### `src/app/page.tsx`

```tsx
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import FondoClub from "@/components/FondoClub";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/home/Hero";
import SponsorsMarquee from "@/components/SponsorsMarquee";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { Clock, MapPin, MessageCircle, Navigation, Users } from "lucide-react";
import {
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  MAPS_URL,
  UBICACION_TEXTO,
  WHATSAPP_TEXTO,
  WHATSAPP_URL,
  deportes,
} from "@/lib/club";

export const metadata: Metadata = {
  title: "VGB Rugby y Hockey Club",
  description: "Sitio institucional de VGB Rugby y Hockey Club",
};

export default function Home() {
  return (
    // isolate: el fondo fijo (-z-10) queda detrás del contenido y no del layout.
    // overflow-x-clip: los elementos que sobresalen del Hero no generan scroll lateral.
    <div className="relative isolate overflow-x-clip">
      <FondoClub />
      <Navbar />

      <main>
        <Hero />
        <SponsorsMarquee />

        <section
          id="deportes"
          className="scroll-mt-24 px-4 py-12 md:px-12 md:py-16 lg:px-24">
          <Reveal>
            <h2 className="mb-6 text-2xl font-bold md:text-3xl">
              Nuestros deportes
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {deportes.map(({ nombre, descripcion, categorias }, i) => (
              <Reveal key={nombre} delay={i * 0.1} className="h-full">
                <article className="h-full rounded-3xl bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-bold">{nombre}</h3>
                  <p className="mt-2 text-gray-500">{descripcion}</p>
                  <h4 className="mt-6 text-sm font-semibold text-yellow-600">
                    Categorías y horarios
                  </h4>
                  <ul className="mt-3 flex flex-col divide-y divide-gray-100">
                    {categorias.map((c) => (
                      <li key={c.nombre} className="py-4 first:pt-0 last:pb-0">
                        <p className="flex flex-wrap items-center gap-2 font-semibold">
                          {c.nombre}
                          {c.edad && (
                            <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-semibold text-yellow-800">
                              {c.edad}
                            </span>
                          )}
                        </p>
                        <ul className="mt-2 flex flex-col gap-1.5 text-sm text-gray-700">
                          {c.horarios.map((h) => (
                            <li key={h.dias + h.hora} className="flex gap-2">
                              <Clock size={16} className="mt-0.5 shrink-0 text-gray-400" aria-hidden />
                              <span>
                                <span className="font-medium text-black">{h.dias}</span>, {h.hora}
                                {h.lugar && (
                                  <span className="text-gray-500">
                                    {" "}
                                    · <MapPin size={13} className="-mt-0.5 inline" aria-hidden /> {h.lugar}
                                  </span>
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                        {c.nota && <p className="mt-2 text-sm text-gray-500">{c.nota}</p>}
                        {c.entrenadores && (
                          <p className="mt-2 flex gap-2 text-sm text-gray-700">
                            <Users size={16} className="mt-0.5 shrink-0 text-gray-400" aria-hidden />
                            <span>
                              {c.entrenadores.length > 1 ? "Entrenadores" : "Entrenador"}:{" "}
                              <span className="font-medium text-black">
                                {c.entrenadores.join(" y ")}
                              </span>
                            </span>
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <FaqAccordion />
      </main>

      {/* pb extra en mobile: el botón flotante de WhatsApp no tapa la última línea */}
      <footer
        id="contacto"
        className="grid scroll-mt-24 grid-cols-1 gap-8 bg-black px-4 pt-12 pb-28 text-white md:grid-cols-2 md:px-12 md:pb-12 lg:px-24"
      >
        <div>
          <h2 className="mb-4 font-bold text-yellow-500">Contacto</h2>
          <ul className="flex flex-col gap-4">
            <li className="flex flex-col items-start gap-3">
              <span className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0" aria-hidden />
                {UBICACION_TEXTO}
              </span>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-[30px] inline-flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 text-sm font-semibold text-black transition-transform active:scale-95"
              >
                <Navigation size={16} aria-hidden />
                Cómo llegar (Google Maps)
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 underline-offset-4 hover:text-yellow-500 hover:underline"
              >
                <MessageCircle size={18} className="shrink-0" aria-hidden />
                <span>
                  {WHATSAPP_TEXTO}
                  <span className="sr-only"> (abre WhatsApp)</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-yellow-500">Redes</h2>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 underline-offset-4 hover:text-yellow-500 hover:underline"
              >
                <InstagramIcon size={18} className="shrink-0" />
                <span>
                  {INSTAGRAM_USUARIO}
                  <span className="sr-only"> en Instagram</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}

```

### `src/components/layout/Navbar.tsx`

```tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import Escudo from "@/components/Escudo";

const links = [
  { href: "#deportes", label: "Deportes" },
  { href: "#faq", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    const onResize = () => window.innerWidth >= 768 && setAbierto(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <header className="fixed top-4 left-1/2 z-40 w-[92%] max-w-5xl -translate-x-1/2">
      <nav
        aria-label="Navegación principal"
        className="flex h-14 items-center justify-between gap-4 rounded-full border border-white/40 bg-white/75 pr-2 pl-3 shadow-sm backdrop-blur-md md:pl-4"
      >
        <Link
          href="/"
          onClick={cerrar}
          className="flex min-w-0 items-center gap-2 font-bold text-black"
        >
          <Escudo size={40} className="size-9 shrink-0 rounded-md md:size-10" />
          <span className="truncate md:text-lg">VGB Rugby y Hockey Club</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-black/5 hover:text-black"
            >
              {label}
            </a>
          ))}
          <Link
            href="/socio"
            className="ml-2 rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-black transition-transform active:scale-95"
          >
            Ingresar
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="menu-mobile"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-black transition-colors active:bg-black/10 md:hidden"
        >
          {abierto ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {abierto && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full mt-2 origin-top rounded-3xl border border-white/40 bg-white/85 p-2 shadow-sm backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={cerrar}
                    className="block rounded-2xl px-4 py-3 font-medium text-gray-800 active:bg-black/5"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="mt-1">
                <Link
                  href="/socio"
                  onClick={cerrar}
                  className="block rounded-2xl bg-yellow-500 px-4 py-3 text-center font-semibold text-black transition-transform active:scale-95"
                >
                  Ingresar
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

```

### `src/components/home/Hero.tsx`

```tsx
"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "motion/react";
import PaloHockey from "@/components/home/PaloHockey";
import PelotaRugby from "@/components/home/PelotaRugby";

type FlotanteProps = {
  /** Capa externa: parallax de scroll (useTransform). */
  parallax?: MotionStyle;
  /** Capa interna: flotación continua. */
  duracion: number;
  amplitud: number;
  angulo: number;
  desfase?: number;
  origen?: string;
  quieto: boolean;
  children: ReactNode;
};

/**
 * Dos capas para que el parallax del scroll y la flotación en bucle
 * no se pisen (ambas animan `y` y `rotate`).
 */
function Flotante({
  parallax,
  duracion,
  amplitud,
  angulo,
  desfase = 0,
  origen = "50% 50%",
  quieto,
  children,
}: FlotanteProps) {
  const bucle = {
    duration: duracion,
    repeat: Infinity,
    ease: "easeInOut",
    delay: desfase,
  } as const;

  return (
    <motion.div style={quieto ? undefined : parallax}>
      <motion.div
        className="pointer-events-auto cursor-default"
        style={{ transformOrigin: origen }}
        animate={
          quieto
            ? undefined
            : { y: [0, -amplitud, 0], rotate: [-angulo, angulo, -angulo] }
        }
        whileHover={quieto ? undefined : { scale: 1.08 }}
        transition={{
          y: bucle,
          rotate: bucle,
          scale: { type: "spring", stiffness: 300, damping: 18 },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const tarjetaRef = useRef<HTMLDivElement>(null);
  const reducirMovimiento = useReducedMotion();

  // 0 cuando la tarjeta está arriba del viewport, 1 cuando terminó de salir.
  const { scrollYProgress } = useScroll({
    target: tarjetaRef,
    offset: ["start start", "end start"],
  });
  const pelotaY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const pelotaRotate = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const paloY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const paloRotate = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const quieto = Boolean(reducirMovimiento);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    // pt extra: la pelota sobresale arriba y no debe chocar con la navbar (top-4 + h-14 = 72px).
    <section className="px-4 pt-32 md:px-12 md:pt-36 lg:px-24">
      <div
        ref={tarjetaRef}
        className="relative overflow-visible rounded-3xl bg-linear-to-br from-neutral-900 via-black to-red-950 shadow-xl"
      >
        {/* Brillos del degradado: recortados a la tarjeta sin recortar la pelota */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          <motion.div
            style={reducirMovimiento ? undefined : { y: glowY }}
            className="absolute -top-24 -left-16 size-80 rounded-full bg-yellow-500/20 blur-3xl"
          />
          <div className="absolute -right-10 -bottom-24 size-72 rounded-full bg-red-600/25 blur-3xl" />
          <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10 ring-inset" />
        </div>

        <div className="relative z-10 flex min-h-[55vh] flex-col items-start justify-center gap-6 px-6 pt-16 pb-28 md:px-14 md:pt-20 md:pb-40 lg:pb-52">
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            Vivimos el deporte en equipo
          </h1>
          <p className="max-w-2xl text-lg font-medium text-yellow-500 md:text-2xl">
            Rugby y hockey en un mismo club
          </p>
          <a
            href="#contacto"
            className="rounded-2xl bg-red-600 px-6 py-3 font-semibold text-white transition-transform active:scale-95"
          >
            Asociate
          </a>
        </div>

        {/* Elementos superpuestos en diagonal: contenedores fijos, ilustraciones reemplazables */}

        {/* Pelota: margen superior derecho. En mobile -right-2 para no generar scroll horizontal */}
        <div className="pointer-events-none absolute -top-8 -right-2 z-20 md:-right-6">
          <Flotante
            parallax={{ y: pelotaY, rotate: pelotaRotate }}
            duracion={3.6}
            amplitud={10}
            angulo={6}
            quieto={quieto}
          >
            <PelotaRugby className="size-20 drop-shadow-xl md:size-24 lg:size-36" />
          </Flotante>
        </div>

        {/*
          Palo: margen inferior derecho. Entra en la tarjeta (alto - 40px):
          mobile 72px, md 120px, lg 168px; el pb del contenido es mayor en cada caso
          para que no pise el subtítulo en pantallas angostas.
          En mobile right-2 para no generar scroll horizontal.
        */}
        <div className="pointer-events-none absolute right-2 -bottom-10 z-20 md:-right-4 lg:-right-6">
          <Flotante
            parallax={{ y: paloY, rotate: paloRotate }}
            duracion={4.4}
            amplitud={6}
            angulo={4}
            desfase={0.4}
            origen="50% 85%"
            quieto={quieto}
          >
            <PaloHockey className="h-28 w-auto drop-shadow-xl md:h-40 lg:h-52" />
          </Flotante>
        </div>
      </div>
    </section>
  );
}

```

### `src/components/home/PaloHockey.tsx`

```tsx
/**
 * Ilustración PROVISORIA de palo de hockey sobre césped + bocha.
 * Para reemplazarla, cambiá el contenido de este componente
 * manteniendo `className` para conservar el tamaño.
 */
const curva = "M46 148 C45 172 40 186 25 186 C15 186 11 178 12 169";

export default function PaloHockey({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 200" className={className} aria-hidden focusable="false">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Contorno claro para que se lea sobre la tarjeta oscura */}
        <path d={`M51 10 L46 148 ${curva.slice(7)}`} stroke="#fafafa" strokeWidth="17" />
        {/* Cuerpo */}
        <path d={`M51 10 L46 148 ${curva.slice(7)}`} stroke="#0a0a0a" strokeWidth="11" />
        {/* Cabeza (curva) en amarillo */}
        <path d={curva} stroke="#eab308" strokeWidth="11" />
        <path d="M46.6 132 L46.1 146" stroke="#dc2626" strokeWidth="11" strokeLinecap="butt" />
        {/* Grip rojo con encintado */}
        <path d="M51 12 L49.4 58" stroke="#dc2626" strokeWidth="11" />
        {[20, 30, 40, 50].map((y) => (
          <path key={y} d={`M45 ${y + 3} L55.5 ${y - 3}`} stroke="#fafafa" strokeWidth="1.6" />
        ))}
      </g>
      {/* Bocha */}
      <circle cx="68" cy="181" r="10" fill="#fafafa" stroke="#0a0a0a" strokeWidth="3" />
      <path d="M62 176 Q68 181 62 187 M74 176 Q68 181 74 187" fill="none" stroke="#d4d4d4" strokeWidth="1.5" />
    </svg>
  );
}

```

### `src/components/home/PelotaRugby.tsx`

```tsx
/**
 * Ilustración PROVISORIA para el elemento superpuesto del Hero.
 * Para reemplazarla, cambiá el contenido de este componente (SVG, <Image>, etc.)
 * manteniendo `className` para conservar el tamaño.
 */
export default function PelotaRugby({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden
      focusable="false"
    >
      <g transform="rotate(-35 60 60)">
        <ellipse cx="60" cy="60" rx="54" ry="34" fill="#fafafa" stroke="#0a0a0a" strokeWidth="4" />
        {/* Franjas del club */}
        <path d="M24 34 Q18 60 24 86" fill="none" stroke="#eab308" strokeWidth="6" />
        <path d="M96 34 Q102 60 96 86" fill="none" stroke="#eab308" strokeWidth="6" />
        <path d="M33 30 Q27 60 33 90" fill="none" stroke="#dc2626" strokeWidth="3" />
        <path d="M87 30 Q93 60 87 90" fill="none" stroke="#dc2626" strokeWidth="3" />
        {/* Costura */}
        <path d="M44 60 H76" stroke="#0a0a0a" strokeWidth="3" strokeLinecap="round" />
        {[48, 54, 60, 66, 72].map((x) => (
          <path key={x} d={`M${x} 55 V65`} stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
}

```

### `src/components/FondoClub.tsx`

```tsx
import Image from "next/image";

/**
 * Foto aérea del club fija detrás de la página, con un velo claro para
 * que la tarjeta oscura del Hero resalte y los textos sigan legibles.
 * Debe renderizarse dentro de un contenedor con `isolate` para que el
 * `-z-10` quede detrás del contenido pero delante del fondo del layout.
 */
export default function FondoClub() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Image
        src="/fotoclubaerea.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
    </div>
  );
}

```

### `src/components/Escudo.tsx`

```tsx
import Image from "next/image";

/** Logo oficial del club. Si cambia el archivo, se actualiza solo acá. */
export const ESCUDO_SRC = "/escudo1.png";

type EscudoProps = {
  /** Tamaño en px (cuadrado). Para tamaños responsive, sumar clases en `className`. */
  size: number;
  className?: string;
};

export default function Escudo({ size, className = "" }: EscudoProps) {
  return (
    <Image
      src={ESCUDO_SRC}
      alt="Escudo VGB Rugby y Hockey Club"
      width={size}
      height={size}
      // `priority` está deprecado en Next 16; `preload` es su reemplazo.
      preload
      className={`object-contain ${className}`}
    />
  );
}

```

### `src/components/Preloader.tsx`

```tsx
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Escudo from "@/components/Escudo";

/** Clave de sessionStorage. El script inline de layout.tsx usa la misma. */
export const PRELOADER_KEY = "vgb-preloader-visto";
/** Entrada 0.8s + pausa visible; recién a los 2.2s empieza la salida (0.6s). */
const DURACION_MS = 2200;

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const reducirMovimiento = useReducedMotion();

  useEffect(() => {
    let visto = false;
    try {
      visto = sessionStorage.getItem(PRELOADER_KEY) === "1";
    } catch {
      // sessionStorage bloqueado (modo privado, etc.): mostramos igual.
    }

    // La marca se guarda al ocultar (no al montar) para que el doble
    // montaje de StrictMode en desarrollo no saltee la animación.
    const timer = setTimeout(
      () => {
        try {
          sessionStorage.setItem(PRELOADER_KEY, "1");
        } catch {}
        setVisible(false);
      },
      visto ? 0 : DURACION_MS,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          id="preloader"
          role="status"
          aria-label="Cargando VGB Rugby y Hockey Club"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          exit={{
            opacity: 0,
            pointerEvents: "none",
            transition: { duration: 0.6, ease: "easeInOut" },
          }}
        >
          <div className="overflow-hidden rounded-3xl">
            <motion.div
              initial={
                reducirMovimiento
                  ? { opacity: 0 }
                  : { y: "100%", opacity: 0 }
              }
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Escudo size={160} className="size-36 md:size-40" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

```

### `src/components/Reveal.tsx`

```tsx
"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  /** Segundos de espera antes de animar (para escalonar tarjetas). */
  delay?: number;
  className?: string;
};

/**
 * Anima sus children al entrar en pantalla (una sola vez).
 * Con `prefers-reduced-motion`, `reducedMotion="user"` anula el desplazamiento
 * y deja solo un fundido. Se resuelve dentro de motion (no cambia el HTML del
 * servidor), así que no hay diferencias de hidratación.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut", delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

```

### `src/components/SponsorsMarquee.tsx`

```tsx
import Image from "next/image";
import Reveal from "@/components/Reveal";

type Sponsor = {
  nombre: string;
  /** Ruta en /public, p. ej. "/sponsors/panaderia.png". Sin logo se muestra el placeholder. */
  logo?: string;
  url?: string;
};

// Cargá acá los sponsors reales.
const sponsors: Sponsor[] = [
  { nombre: "Sponsor 1" },
  { nombre: "Sponsor 2" },
  { nombre: "Sponsor 3" },
  { nombre: "Sponsor 4" },
  { nombre: "Sponsor 5" },
  { nombre: "Sponsor 6" },
];

function Logo({ nombre, logo }: Sponsor) {
  return logo ? (
    <Image
      src={logo}
      alt={nombre}
      width={160}
      height={64}
      className="h-16 w-40 object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
    />
  ) : (
    <div className="flex h-16 w-40 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white/60 text-sm font-medium text-gray-400">
      {nombre}
    </div>
  );
}

function Lista({ duplicada = false }: { duplicada?: boolean }) {
  return (
    // mx (no gap) para que cada copia mida exactamente el 50% del carril.
    <ul className="flex shrink-0" aria-hidden={duplicada || undefined}>
      {sponsors.map((s) => (
        <li key={s.nombre} className="mx-4 shrink-0">
          {s.url ? (
            <a href={s.url} target="_blank" rel="noopener noreferrer" tabIndex={duplicada ? -1 : undefined}>
              <Logo {...s} />
            </a>
          ) : (
            <Logo {...s} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default function SponsorsMarquee() {
  return (
    <section aria-labelledby="sponsors-titulo" className="pt-20 pb-4 md:pt-24">
      <Reveal>
        <h2
          id="sponsors-titulo"
          className="mb-6 px-4 text-center text-sm font-semibold tracking-widest text-gray-500 uppercase"
        >
          Nos acompañan
        </h2>
      </Reveal>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          <Lista />
          <Lista duplicada />
        </div>
      </div>
    </section>
  );
}

```

### `src/components/FaqAccordion.tsx`

```tsx
"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  MAPS_URL,
  UBICACION_TEXTO,
  WHATSAPP_TEXTO,
  WHATSAPP_URL,
  deportes,
} from "@/lib/club";

type Pregunta = { pregunta: string; respuesta: ReactNode };

const enlace =
  "font-semibold text-black underline decoration-yellow-500 decoration-2 underline-offset-4 hover:text-yellow-700";

/** Horarios generados desde los mismos datos que las tarjetas de "Nuestros deportes". */
function HorariosReales() {
  return (
    <div className="flex flex-col gap-4">
      {deportes.map((d) => (
        <div key={d.nombre}>
          <p className="font-semibold text-black">{d.nombre}</p>
          <ul className="mt-1 flex list-disc flex-col gap-1 pl-5">
            {d.categorias.map((c) => (
              <li key={c.nombre}>
                <span className="font-medium text-black">
                  {c.nombre}
                  {c.edad && ` (${c.edad})`}:
                </span>{" "}
                {c.horarios
                  .map(
                    (h, i) =>
                      // A mitad de la oración, el día va en minúscula ("… y sábados de …").
                      `${i > 0 ? h.dias.toLowerCase() : h.dias} de ${h.hora}${h.lugar ? ` (${h.lugar})` : ""}`,
                  )
                  .join(" y ")}
                .
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const preguntas: Pregunta[] = [
  {
    pregunta: "¿Cómo me asocio al club?",
    respuesta: (
      <>
        Escribinos por WhatsApp a{" "}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={enlace}>
          {WHATSAPP_TEXTO}
        </a>{" "}
        o acercate en horario de entrenamiento y te contamos todo lo necesario para sumarte.
      </>
    ),
  },
  {
    pregunta: "¿Qué edades y categorías hay en Rugby y Hockey?",
    respuesta: (
      <>
        <strong className="text-black">Rugby:</strong> arrancamos con <strong className="text-black">Rugby Tag desde los 4 años</strong> (de 4 a 8 años) y seguimos con Infantiles, Juveniles y Superior.{" "}
        <strong className="text-black">Hockey:</strong> entrenan Séptima, Sexta y Primera. Consultanos qué categoría te corresponde.
      </>
    ),
  },
  {
    pregunta: "¿Qué días y horarios se entrena?",
    respuesta: <HorariosReales />,
  },
  {
    pregunta: "¿Dónde queda la cancha?",
    respuesta: (
      <>
        La cancha del VGB Rugby y Hockey Club está en {UBICACION_TEXTO}:{" "}
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={enlace}>
          Cómo llegar (Google Maps)
        </a>
        . Los miércoles, Rugby Tag entrena en el Colegio Alemán.
      </>
    ),
  },
  {
    pregunta: "¿Necesito experiencia previa para empezar?",
    respuesta:
      "No. Recibimos a chicos, chicas y adultos sin experiencia: los entrenadores acompañan a cada uno según su nivel. Consultanos por WhatsApp qué necesitás para tu primer entrenamiento.",
  },
];

function Item({
  pregunta,
  respuesta,
  abierto,
  onToggle,
}: Pregunta & { abierto: boolean; onToggle: () => void }) {
  const id = useId();
  const reducirMovimiento = useReducedMotion();

  return (
    <div className="rounded-3xl bg-white shadow-sm">
      <h3>
        <button
          type="button"
          id={`${id}-boton`}
          aria-expanded={abierto}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left font-semibold md:text-lg"
        >
          {pregunta}
          <span
            className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              abierto ? "bg-yellow-500 text-black" : "bg-gray-100 text-gray-700"
            }`}
          >
            <Plus
              size={18}
              aria-hidden
              className={`transition-transform duration-300 motion-reduce:transition-none ${
                abierto ? "rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {abierto && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-boton`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reducirMovimiento ? 0 : 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-gray-600">{respuesta}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqAccordion() {
  const [abierta, setAbierta] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      // pb-28 en mobile: al llegar al final, la última pregunta queda por encima
      // del botón flotante de WhatsApp (bottom-6 + 56px de alto).
      className="scroll-mt-24 px-4 pt-12 pb-28 md:px-12 md:py-16 lg:px-24"
    >
      <Reveal>
        <h2 id="faq-titulo" className="mb-6 text-2xl font-bold md:text-3xl">
          Preguntas frecuentes
        </h2>
      </Reveal>
      <div className="flex max-w-3xl flex-col gap-3">
        {preguntas.map((p, i) => (
          <Reveal key={p.pregunta} delay={i * 0.06}>
            <Item
              {...p}
              abierto={abierta === i}
              onToggle={() => setAbierta(abierta === i ? null : i)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

```

### `src/components/WhatsAppButton.tsx`

```tsx
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { WHATSAPP_URL } from "@/lib/club";

const UMBRAL_PX = 300;

export default function WhatsAppButton() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > UMBRAL_PX));

  return (
    // Con prefers-reduced-motion se anula la escala y queda solo el fundido.
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible && (
          <motion.a
            key="whatsapp"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribinos por WhatsApp"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed right-6 bottom-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/60 transition-shadow hover:shadow-xl focus-visible:ring-black focus-visible:outline-none"
          >
            <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden focusable="false">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
          </motion.a>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

```

### `src/components/icons/InstagramIcon.tsx`

```tsx
/** Ícono de Instagram con el mismo estilo de trazo que lucide-react. */
export default function InstagramIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      focusable="false"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

```

### Datos compartidos

### `src/lib/club.ts`

```ts
/**
 * Datos de contacto del club, compartidos por el botón de WhatsApp,
 * el footer y las preguntas frecuentes. Cambiar acá actualiza toda la web.
 * (Vive fuera de los componentes "use client" para poder usarse también
 * desde componentes de servidor.)
 */

/** Número en formato internacional, sin "+", espacios ni guiones. */
export const WHATSAPP_NUMERO = "5493546404736";
/** Cómo se muestra el número en la web. */
export const WHATSAPP_TEXTO = "3546 40-4736 - Nati";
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

```

## 5. Portal del Socio (`/socio`)

### `src/app/socio/page.tsx`

```tsx
import { Banknote, HeartPulse, ShoppingCart, Trophy } from "lucide-react";
import DigitalCredential from "@/components/socio/DigitalCredential";

const accesosRapidos = [
  { label: "Pagar Cuota", icon: Banknote },
  { label: "Subir Apto Médico", icon: HeartPulse },
  { label: "Fixture y Tercer Tiempo", icon: Trophy },
  { label: "Tienda del Club", icon: ShoppingCart },
];

export default function SocioDashboard() {
  return (
    <main className="flex flex-col gap-6 p-4 pb-28 md:px-12 lg:px-24">
      <h1 className="text-xl font-bold">Club OS</h1>

      <DigitalCredential
        nombre="Sofía Martínez"
        deporte="Hockey Femenino"
        categoria="Primera"
      />

      <section>
        <h2 className="mb-3 text-lg font-bold">Accesos Rápidos</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {accesosRapidos.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className="flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl bg-white p-4 text-center text-sm font-semibold shadow-sm transition-transform active:scale-95"
            >
              <Icon size={36} className="text-yellow-600" aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

```

### `src/components/socio/DigitalCredential.tsx`

```tsx
type DigitalCredentialProps = {
  nombre: string;
  deporte: string;
  categoria: string;
  cuotaAlDia?: boolean;
};

export default function DigitalCredential({
  nombre,
  deporte,
  categoria,
  cuotaAlDia = true,
}: DigitalCredentialProps) {
  return (
    <section
      aria-label="Credencial digital del socio"
      className="rounded-3xl bg-black p-6 text-white shadow-sm"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
        Credencial de socio
      </p>
      <h2 className="mt-4 text-2xl font-bold">{nombre}</h2>

      <dl className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-xs text-yellow-500">Deporte</dt>
          <dd className="font-medium">{deporte}</dd>
        </div>
        <div>
          <dt className="text-xs text-yellow-500">Categoría</dt>
          <dd className="font-medium">{categoria}</dd>
        </div>
      </dl>

      <p
        className={`mt-6 rounded-2xl py-3 text-center text-lg font-bold tracking-wide text-white ${
          cuotaAlDia ? "bg-green-600" : "bg-red-600"
        }`}
      >
        {cuotaAlDia ? "CUOTA AL DÍA" : "CUOTA IMPAGA"}
      </p>
    </section>
  );
}

```

### `src/components/layout/BottomNav.tsx`

```tsx
"use client";

import { usePathname } from "next/navigation";
import { Calendar, CreditCard, Home, User } from "lucide-react";

const items = [
  { label: "Inicio", icon: Home, active: true },
  { label: "Cuotas", icon: CreditCard, active: false },
  { label: "Reservas", icon: Calendar, active: false },
  { label: "Perfil", icon: User, active: false },
];

export default function BottomNav() {
  const pathname = usePathname();

  if (!pathname.startsWith("/socio")) return null;

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-50 w-full rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_3px_rgb(0_0_0/0.08)]"
    >
      <ul className="grid grid-cols-4 px-2 py-2">
        {items.map(({ label, icon: Icon, active }) => (
          <li key={label}>
            <button
              type="button"
              aria-current={active ? "page" : undefined}
              className={`flex w-full flex-col items-center gap-1 rounded-2xl py-2 text-xs font-medium transition-colors active:bg-gray-100 ${
                active ? "text-yellow-600" : "text-gray-500"
              }`}
            >
              <Icon size={24} strokeWidth={active ? 2.5 : 2} aria-hidden />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

```

## 6. Panel Directivo (`/admin`)

### `src/app/admin/page.tsx`

```tsx
import { CircleAlert, Users, Wallet } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import AdminNav from "@/components/layout/AdminNav";

const pagosPendientes = [
  { socio: "Juan Pérez", monto: "$45.000", fecha: "30/10/2026" },
  { socio: "Camila Rodríguez", monto: "$45.000", fecha: "29/10/2026" },
  { socio: "Tomás Gómez", monto: "$90.000", fecha: "27/10/2026" },
];

export default function AdminDashboard() {
  return (
    <>
      <header className="p-4 pb-0">
        <h1 className="text-xl font-bold">Panel Directivo - Club OS</h1>
      </header>

      <main className="flex flex-col gap-6 p-4 pb-28">
        <section aria-label="Métricas del club" className="grid gap-4">
          <StatCard
            title="Socios Activos"
            value="342"
            icon={Users}
            trend={2.4}
          />
          <StatCard
            title="Morosidad"
            value="12%"
            icon={CircleAlert}
            trend={-3}
          />
          <StatCard
            title="Recaudación Mensual"
            value="$1.2M"
            icon={Wallet}
            trend={8.5}
          />
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold">
            Pagos Pendientes de Aprobación
          </h2>
          <ul className="flex flex-col gap-4">
            {pagosPendientes.map(({ socio, monto, fecha }) => (
              <li key={socio} className="rounded-3xl bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold">{socio}</h3>
                    <p className="text-sm text-gray-500">{fecha}</p>
                  </div>
                  <p className="font-bold">{monto}</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className="rounded-2xl bg-gray-100 px-3 py-2 text-sm font-semibold transition-colors active:bg-gray-200"
                  >
                    Ver Comprobante
                  </button>
                  <button
                    type="button"
                    className="rounded-2xl bg-black px-3 py-2 text-sm font-semibold text-yellow-500 transition-transform active:scale-95"
                  >
                    Aprobar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <AdminNav />
    </>
  );
}

```

### `src/components/admin/StatCard.tsx`

```tsx
import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
  trend: number;
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
}: StatCardProps) {
  const positive = trend >= 0;
  const TrendIcon = positive ? TrendingUp : TrendingDown;

  return (
    <article className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm">
      <div className="rounded-2xl bg-black p-3 text-yellow-500">
        <Icon size={24} aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <p
        className={`flex items-center gap-1 text-sm font-semibold ${
          positive ? "text-green-600" : "text-red-600"
        }`}
      >
        <TrendIcon size={16} aria-hidden />
        {trend.toLocaleString("es-AR", { signDisplay: "always" })}%
      </p>
    </article>
  );
}

```

### `src/components/layout/AdminNav.tsx`

```tsx
import { Home, Settings, Users, Wallet } from "lucide-react";

const items = [
  { label: "Inicio", icon: Home, active: true },
  { label: "Socios", icon: Users, active: false },
  { label: "Finanzas", icon: Wallet, active: false },
  { label: "Configuración", icon: Settings, active: false },
];

export default function AdminNav() {
  return (
    <nav
      aria-label="Navegación de administración"
      className="fixed inset-x-0 bottom-0 z-50 w-full rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_3px_rgb(0_0_0/0.08)]"
    >
      <ul className="grid grid-cols-4 px-2 py-2">
        {items.map(({ label, icon: Icon, active }) => (
          <li key={label}>
            <button
              type="button"
              aria-current={active ? "page" : undefined}
              className={`flex w-full flex-col items-center gap-1 rounded-2xl py-2 text-xs font-medium transition-colors active:bg-gray-100 ${
                active ? "text-yellow-600" : "text-gray-500"
              }`}
            >
              <Icon size={24} strokeWidth={active ? 2.5 : 2} aria-hidden />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

```
