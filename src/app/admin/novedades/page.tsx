import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorNovedades from "@/components/admin/GestorNovedades";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";

export const metadata: Metadata = { title: "Novedades" };

export default function NovedadesAdminPage() {
  return (
    <>
      <Encabezado titulo="Novedades" descripcion="Lo que publiques acá aparece en la sección “Lo último del club” de la home." />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  return <GestorNovedades novedades={await repo.listarNovedades()} hoy={hoyISO()} />;
}
