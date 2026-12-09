import type { Metadata } from "next";
import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorQuincho from "@/components/admin/GestorQuincho";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";

export const metadata: Metadata = { title: "Quincho" };

export default function QuinchoAdminPage() {
  return (
    <>
      <Encabezado
        titulo="Quincho"
        descripcion="Pedidos de reserva de los socios. Confirmá o rechazá cada uno; no se pueden confirmar dos reservas para el mismo día y turno."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  const [reservas, socios] = await Promise.all([repo.listarReservas(), repo.listarSocios()]);
  return <GestorQuincho reservas={reservas} socios={socios.map((s) => ({ id: s.id, nombre: s.nombre }))} hoy={hoyISO()} />;
}
