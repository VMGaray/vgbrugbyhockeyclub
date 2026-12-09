import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorFixture from "@/components/admin/GestorFixture";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";

export const metadata: Metadata = { title: "Fixture" };

export default function FixtureAdminPage() {
  return (
    <>
      <Encabezado titulo="Fixture" descripcion="Fechas de cada deporte y categoría. Cargá el resultado cuando se juegue el partido." />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  const [partidos, deportes] = await Promise.all([repo.listarFixture(), repo.listarDeportes()]);
  const categorias = Object.fromEntries(deportes.map((d) => [d.nombre, d.categorias.map((c) => c.nombre)]));
  return <GestorFixture partidos={partidos} categorias={categorias} hoy={hoyISO()} />;
}
