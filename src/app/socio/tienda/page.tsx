import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageCheck, X } from "lucide-react";
import Tienda from "@/components/socio/Tienda";
import { TituloPortal, TituloSeccion } from "@/components/socio/Bloques";
import { BotonAccion } from "@/components/admin/Botones";
import { Esqueleto, Insignia } from "@/components/admin/Encabezado";
import { cancelarPedido } from "@/app/socio/acciones";
import { exigirSocioPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { ESTADO_PEDIDO } from "@/lib/datos/pedidos";
import { fechaCorta, formatearPesos } from "@/lib/formato";

export const metadata: Metadata = { title: "Tienda" };

export default function TiendaPage() {
  return (
    <>
      <TituloPortal
        eyebrow="Indumentaria oficial"
        titulo="Tienda del club"
        descripcion="Armá tu pedido acá y retiralo en la secretaría. Se paga al retirar."
      />
      <Suspense fallback={<Esqueleto />}>
        <Contenido />
      </Suspense>
    </>
  );
}

async function Contenido() {
  const sesion = await exigirSocioPagina();
  const [productos, pedidos] = await Promise.all([repo.listarProductos(), repo.listarPedidos(sesion.id)]);

  return (
    <div className="flex flex-col gap-12">
      <Tienda productos={productos} />

      {pedidos.length > 0 && (
        <section aria-labelledby="pedidos-titulo">
          <TituloSeccion id="pedidos-titulo">Mis pedidos</TituloSeccion>
          <ul className="flex flex-col gap-3">
            {pedidos.map((p) => {
              const e = ESTADO_PEDIDO[p.estado];
              return (
                <li
                  key={p.id}
                  className={`flex flex-col gap-3 rounded-card border bg-surface p-5 sm:flex-row sm:items-center ${
                    p.estado === "listo" ? "border-emerald-400/40" : "border-line"
                  } ${p.estado === "cancelado" ? "opacity-60" : ""}`}
                >
                  <PackageCheck size={24} aria-hidden className="hidden shrink-0 text-gold sm:block" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-muted">Pedido del {fechaCorta(p.fecha)}</p>
                    <p className="font-semibold text-ink">
                      {p.items.map((i) => `${i.cantidad}× ${i.nombre}${i.talle ? ` (${i.talle})` : ""}`).join(" · ")}
                    </p>
                    {p.nota && <p className="text-sm text-muted">“{p.nota}”</p>}
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <Insignia tono={e.tono}>{e.texto}</Insignia>
                    <p className="font-display text-2xl font-black text-ink">{formatearPesos(p.total)}</p>
                    {p.estado === "pendiente" && (
                      <BotonAccion accion={cancelarPedido.bind(null, p.id)} icono={<X aria-hidden />} variante="fantasma" chico confirmar="¿Cancelar?">
                        Cancelar
                      </BotonAccion>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
