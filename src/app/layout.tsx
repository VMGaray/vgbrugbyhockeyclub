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
