import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorGaleria from "@/components/admin/GestorGaleria";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";

export const metadata: Metadata = { title: "Galería" };

export default function GaleriaAdminPage() {
  return (
    <>
      <Encabezado
        titulo="Galería"
        descripcion="Fotos de partidos y eventos. Se ven en /galeria, en la página de cada deporte y, las destacadas, en la home."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  const fotos = await repo.listarFotos();
  const albumes = [...new Set(fotos.map((f) => f.album))].sort((a, b) => a.localeCompare(b, "es"));
  return <GestorGaleria fotos={fotos} albumes={albumes} hoy={hoyISO()} />;
}
