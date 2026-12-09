import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import Preloader from "@/components/Preloader";
import { PRELOADER_KEY } from "@/lib/preloader";
import { DESCRIPCION_SITIO, MODO_DEMO, NOMBRE_CORTO, NOMBRE_SITIO, URL_SITIO } from "@/lib/sitio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Solo se usa en los horarios (más abajo en la página): no se precarga.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  // Los títulos usan 900 (font-black) y la navbar 800. Menos pesos = menos archivos para bajar.
  weight: ["800", "900"],
});

/**
 * SEO y vista previa al compartir (WhatsApp, Facebook, Instagram, X).
 * La imagen para compartir es src/app/opengraph-image.jpg (1200×630) y Next la suma sola.
 * Cada página puede poner su título: se muestra como "Título · VGB Rugby y Hockey Club".
 */
export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: {
    default: `${NOMBRE_SITIO} · Villa General Belgrano`,
    template: `%s · ${NOMBRE_SITIO}`,
  },
  description: DESCRIPCION_SITIO,
  applicationName: NOMBRE_SITIO,
  keywords: [
    "rugby",
    "hockey",
    "Villa General Belgrano",
    "Valle de Calamuchita",
    "Córdoba",
    "club de rugby",
    "club de hockey",
    "rugby infantil",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: NOMBRE_SITIO,
    title: NOMBRE_SITIO,
    description: DESCRIPCION_SITIO,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: NOMBRE_SITIO,
    description: DESCRIPCION_SITIO,
  },
  appleWebApp: { title: NOMBRE_CORTO, statusBarStyle: "black-translucent" },
  // Que el celular no convierta números sueltos (DNI, montos) en links de llamada.
  formatDetection: { telephone: false },
  // Demo publicada: se puede compartir el link, pero que no aparezca en Google.
  ...(MODO_DEMO && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  // Barras de desplazamiento y controles nativos (selects, fechas) en modo oscuro.
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${PRELOADER_KEY}")==="1")document.documentElement.dataset.preloaderVisto=""}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full bg-obsidian text-white selection:bg-gold selection:text-black">
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-full bg-gold px-5 py-3 font-bold text-black focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Saltar al contenido
        </a>
        <Preloader />
        <div className="min-h-screen w-full bg-obsidian">{children}</div>
      </body>
    </html>
  );
}