import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import BottomNav from "@/components/layout/BottomNav";
import Preloader from "@/components/Preloader";
import { PRELOADER_KEY } from "@/lib/preloader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Club OS — VGB Rugby & Hockey Club",
  description: "Plataforma oficial de Villa General Belgrano Rugby y Hockey Club",
};

export const viewport: Viewport = {
  themeColor: "#09090b",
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
        <Suspense fallback={null}>
          <BottomNav />
        </Suspense>
      </body>
    </html>
  );
}