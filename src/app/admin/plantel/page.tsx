import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorPlantel from "@/components/admin/GestorPlantel";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";

export const metadata: Metadata = { title: "Plantel" };

export default function PlantelAdminPage() {
  return (
    <>
      <Encabezado
        titulo="Plantel"
        descripcion="Cuerpo técnico y jugadores de cada categoría. Se muestran en las páginas de rugby y hockey."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  const [plantel, deportes] = await Promise.all([repo.listarPlantel(), repo.listarDeportes()]);
  const categorias = Object.fromEntries(deportes.map((d) => [d.nombre, d.categorias.map((c) => c.nombre)]));
  return <GestorPlantel plantel={plantel} categorias={categorias} />;
}
