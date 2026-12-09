import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorHorarios from "@/components/admin/GestorHorarios";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";

export const metadata: Metadata = { title: "Horarios" };

export default function HorariosAdminPage() {
  return (
    <>
      <Encabezado
        titulo="Horarios"
        descripcion="Categorías, entrenadores y horarios de entrenamiento. Alimentan las tarjetas de deportes, la agenda semanal y las preguntas frecuentes de la home."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  return <GestorHorarios deportes={await repo.listarDeportes()} />;
}
