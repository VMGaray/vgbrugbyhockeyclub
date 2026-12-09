import type { Metadata } from "next";
import { Suspense } from "react";
import AvisoDemo from "@/components/AvisoDemo";
import FondoClub from "@/components/FondoClub";
import AdminNav from "@/components/admin/AdminNav";
import UsuarioActual from "@/components/admin/UsuarioActual";

export const metadata: Metadata = {
  title: { default: "Panel Directivo", template: "%s · Panel Directivo" },
  robots: { index: false },
};

/**
 * Estructura del panel. El acceso se controla en src/proxy.ts y, otra vez,
 * dentro de cada página (exigirAdminPagina) y de cada Server Action (exigirAdmin).
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="relative isolate">
      <FondoClub />
      <div className="mx-auto flex max-w-7xl flex-col px-4 md:px-8 lg:flex-row lg:gap-10">
        <Suspense fallback={<div className="hidden w-64 shrink-0 lg:block" />}>
          <AdminNav
            usuario={
              <Suspense fallback={<div className="size-9" />}>
                <UsuarioActual />
              </Suspense>
            }
          />
        </Suspense>
        <main id="contenido" tabIndex={-1} className="min-w-0 flex-1 pb-20 outline-none">
          <AvisoDemo className="mt-6 mb-2 lg:mt-8" />
          {children}
        </main>
      </div>
    </div>
  );
}
