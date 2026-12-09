import { Suspense } from "react";
import Encabezado, { Esqueleto } from "@/components/admin/Encabezado";
import GestorTienda from "@/components/admin/GestorTienda";
import { exigirAdminPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";

export default function TiendaAdminPage() {
  return (
    <>
      <Encabezado
        titulo="Tienda"
        descripcion="Pedidos de indumentaria que hacen los socios desde su portal, y el catálogo que ven. Se pagan y retiran en la secretaría."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  await exigirAdminPagina();
  const [pedidos, productos] = await Promise.all([repo.listarPedidos(), repo.listarProductos()]);
  return <GestorTienda pedidos={pedidos} productos={productos} />;
}
