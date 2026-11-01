import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-100 text-black">
        <div className="mx-auto min-h-dvh w-full max-w-md bg-gray-50 shadow-sm">
          {children}
        </div>
      </body>
    </html>
  );
}
