import type { Metadata } from "next";
import { Suspense } from "react";
import { TituloPortal } from "@/components/socio/Bloques";
import { ListaAvisos } from "@/components/socio/Avisos";
import { Esqueleto } from "@/components/admin/Encabezado";
import { exigirSocioPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";

export const metadata: Metadata = { title: "Avisos" };

export default function AvisosSocioPage() {
  return (
    <>
      <TituloPortal
        eyebrow="Campanita"
        titulo="Avisos"
        descripcion="Comunicados de la comisión y novedades de tu cuota, reservas, pedidos y premios."
      />
      <Suspense fallback={<Esqueleto filas={4} />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  const sesion = await exigirSocioPagina();
  return <ListaAvisos avisos={await repo.listarAvisos(sesion.id)} />;
}
