import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import TablaSocios from "@/components/admin/TablaSocios";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";

export default function SociosPage() {
  return (
    <>
      <Encabezado
        titulo="Socios y cuotas"
        descripcion="Buscá socios, filtrá por estado de la cuota y registrá pagos hechos en efectivo o por transferencia."
      />
      <Suspense fallback={<Esqueleto filas={6} />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  return <TablaSocios socios={await repo.listarSocios()} hoy={hoyISO()} />;
}
