import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorMenciones from "@/components/admin/GestorMenciones";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";

export const metadata: Metadata = { title: "Menciones" };

export default function MencionesAdminPage() {
  return (
    <>
      <Encabezado
        titulo="Menciones y premios"
        descripcion="Reconocimientos de cada socio: premios, convocatorias y logros. Cada socio los ve en su perfil."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  const [menciones, socios] = await Promise.all([repo.listarMenciones(), repo.listarSocios()]);
  return <GestorMenciones menciones={menciones} socios={socios.map((s) => ({ id: s.id, nombre: s.nombre }))} hoy={hoyISO()} />;
}
