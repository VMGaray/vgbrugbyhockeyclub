"use client";

import { useState } from "react";
import Image from "next/image";
import { Ban, Check, PackageCheck, Pencil, Plus, Shirt, Trash2 } from "lucide-react";
import type { Pedido, Producto } from "@/lib/datos/tipos";
import { borrarProducto, cambiarEstadoPedido, guardarProducto } from "@/app/admin/acciones";
import { ESTADO_PEDIDO } from "@/lib/datos/pedidos";
import { fechaCorta, formatearPesos } from "@/lib/formato";
import Tabs from "@/components/ui/Tabs";
import { BotonAccion, estiloBoton } from "./Botones";
import { AreaTexto, Campo, Selector } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type Vista = "Pedidos" | "Catálogo";
type Edicion = null | "nuevo" | Producto;

export default function GestorTienda({ pedidos, productos }: { pedidos: Pedido[]; productos: Producto[] }) {
  const [vista, setVista] = useState<Vista>("Pedidos");
  const [verCerrados, setVerCerrados] = useState(false);
  const [edicion, setEdicion] = useState<Edicion>(null);
  const actual = edicion && edicion !== "nuevo" ? edicion : undefined;

  const abiertos = pedidos.filter((p) => p.estado === "pendiente" || p.estado === "listo");
  const cerrados = pedidos.filter((p) => p.estado === "entregado" || p.estado === "cancelado");
  const lista = verCerrados ? cerrados : abiertos;

  return (
    <>
      <Tabs opciones={["Pedidos", "Catálogo"] as const} valor={vista} onChange={setVista} etiqueta="Sección de la tienda">
        {(panelId, tabId) => (
          <div id={panelId} role="tabpanel" aria-labelledby={tabId}>
            <div className="-mt-2 mb-4 flex justify-end">
              {vista === "Catálogo" ? (
                <button type="button" onClick={() => setEdicion("nuevo")} className={estiloBoton("primario")}>
                  <Plus size={16} aria-hidden /> Nuevo producto
                </button>
              ) : (
                <button type="button" onClick={() => setVerCerrados((v) => !v)} className={estiloBoton("fantasma")}>
                  {verCerrados ? `Ver en curso (${abiertos.length})` : `Ver entregados y cancelados (${cerrados.length})`}
                </button>
              )}
            </div>

            {vista === "Pedidos" ? (
              lista.length === 0 ? (
                <Vacio>{verCerrados ? "No hay pedidos cerrados." : "No hay pedidos en curso."}</Vacio>
              ) : (
                <ul className="flex flex-col gap-3">
                  {lista.map((p) => {
                    const e = ESTADO_PEDIDO[p.estado];
                    return (
                      <li
                        key={p.id}
                        className={`flex flex-col gap-4 rounded-card border bg-surface p-5 lg:flex-row lg:items-center ${p.estado === "pendiente" ? "border-gold/30" : "border-line"}`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-bold text-ink">{p.socioNombre}</p>
                            <Insignia tono={e.tono}>{e.texto}</Insignia>
                            <span className="text-xs text-muted">{fechaCorta(p.fecha)}</span>
                          </div>
                          <ul className="mt-1 text-sm text-neutral-300">
                            {p.items.map((i) => (
                              <li key={`${i.productoId}-${i.talle ?? ""}`}>
                                {i.cantidad}× {i.nombre}
                                {i.talle ? ` · talle ${i.talle}` : ""}
                              </li>
                            ))}
                          </ul>
                          {p.nota && <p className="mt-1 text-sm text-muted">Nota: “{p.nota}”</p>}
                        </div>
                        <p className="font-display text-2xl font-black text-ink">{formatearPesos(p.total)}</p>
                        {!verCerrados && (
                          <div className="flex flex-wrap justify-end gap-2">
                            <BotonAccion
                              accion={cambiarEstadoPedido.bind(null, p.id, "cancelado")}
                              icono={<Ban aria-hidden />}
                              variante="fantasma"
                              chico
                              confirmar="¿Cancelar?"
                            >
                              Cancelar
                            </BotonAccion>
                            {p.estado === "pendiente" ? (
                              <BotonAccion
                                accion={cambiarEstadoPedido.bind(null, p.id, "listo")}
                                icono={<Check aria-hidden />}
                                variante="primario"
                                chico
                              >
                                Listo para retirar
                              </BotonAccion>
                            ) : (
                              <BotonAccion
                                accion={cambiarEstadoPedido.bind(null, p.id, "entregado")}
                                icono={<PackageCheck aria-hidden />}
                                variante="primario"
                                chico
                              >
                                Entregado y cobrado
                              </BotonAccion>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )
            ) : productos.length === 0 ? (
              <Vacio>El catálogo está vacío.</Vacio>
            ) : (
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {productos.map((p) => (
                  <li key={p.id} className="flex gap-4 rounded-card border border-line bg-surface p-4">
                    <span className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/5">
                      {p.foto ? (
                        <Image src={p.foto} alt="" fill sizes="80px" className="object-cover" />
                      ) : (
                        <Shirt size={28} aria-hidden className="text-gold/50" />
                      )}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="truncate font-bold text-ink">{p.nombre}</p>
                      <p className="text-sm text-muted">
                        {formatearPesos(p.precio)} · {p.categoria}
                      </p>
                      {!p.disponible && <span className="text-xs font-semibold text-crimson-bright">Sin stock</span>}
                      <div className="mt-auto flex justify-end gap-2 pt-2">
                        <BotonAccion
                          accion={borrarProducto.bind(null, p.id)}
                          icono={<Trash2 aria-hidden />}
                          variante="fantasma"
                          chico
                          confirmar="¿Borrar?"
                          etiqueta={`Borrar ${p.nombre}`}
                        >
                          <span className="sr-only">Borrar</span>
                        </BotonAccion>
                        <button type="button" onClick={() => setEdicion(p)} className={estiloBoton("secundario", true)}>
                          <Pencil size={14} aria-hidden /> Editar
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Tabs>

      <FormularioDialogo
        titulo={actual ? "Editar producto" : "Nuevo producto"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarProducto}
        id={actual?.id}
      >
        <Campo etiqueta="Nombre" name="nombre" required defaultValue={actual?.nombre} />
        <AreaTexto etiqueta="Descripción" name="descripcion" defaultValue={actual?.descripcion} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Campo etiqueta="Precio ($)" name="precio" type="number" required min={1} step={1} defaultValue={actual?.precio} />
          <Selector
            etiqueta="Categoría"
            name="categoria"
            required
            defaultValue={actual?.categoria}
            opciones={["Juego", "Entrenamiento", "Abrigo", "Accesorios"]}
          />
        </div>
        <Campo
          etiqueta="Talles (opcional)"
          name="talles"
          defaultValue={actual?.talles.join(", ")}
          placeholder="S, M, L, XL"
          ayuda="Separados por coma. Vacío = talle único."
        />
        <Campo
          etiqueta="Foto (opcional)"
          name="foto"
          defaultValue={actual?.foto}
          placeholder="/fotos/buzo.jpg"
          ayuda="Copiá la imagen a public/fotos/ y escribí su ruta."
        />
        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-200">
          <input type="checkbox" name="disponible" defaultChecked={actual?.disponible ?? true} className="size-5 accent-gold" />
          Hay stock (los socios lo pueden pedir)
        </label>
      </FormularioDialogo>
    </>
  );
}
