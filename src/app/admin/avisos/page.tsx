import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorAvisos from "@/components/admin/GestorAvisos";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";

export const metadata: Metadata = { title: "Avisos a socios" };

export default function AvisosAdminPage() {
  return (
    <>
      <Encabezado
        titulo="Avisos a socios"
        descripcion="Mandá comunicados a todos los socios, a un deporte o a una persona. Les aparecen en la campanita del portal. Los avisos de cuota, quincho, tienda y menciones salen solos."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  const [comunicados, socios] = await Promise.all([repo.listarComunicados(), repo.listarSocios()]);
  return (
    <GestorAvisos
      comunicados={comunicados}
      socios={socios.map((s) => ({ id: s.id, nombre: s.nombre, deporte: s.deporte }))}
    />
  );
}
