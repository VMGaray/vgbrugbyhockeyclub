import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorSponsors from "@/components/admin/GestorSponsors";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";

export const metadata: Metadata = { title: "Sponsors" };

export default function SponsorsAdminPage() {
  return (
    <>
      <Encabezado titulo="Sponsors" descripcion="Empresas que acompañan al club. Se muestran en la cinta “Nos acompañan” de la home." />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  return <GestorSponsors sponsors={await repo.listarSponsors()} />;
}
