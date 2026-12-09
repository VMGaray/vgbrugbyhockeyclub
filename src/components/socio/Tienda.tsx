"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CircleCheck, Minus, Plus, Shirt, ShoppingBag, Trash2 } from "lucide-react";
import { confirmarPedido } from "@/app/socio/acciones";
import { estiloBoton } from "@/components/admin/Botones";
import { estiloInput } from "@/components/admin/Campos";
import Dialogo from "@/components/admin/Dialogo";
import type { CategoriaProducto, Producto } from "@/lib/datos/tipos";
import { formatearPesos } from "@/lib/formato";
import { carrito, useCarrito } from "./carrito";

type Filtro = "Todo" | CategoriaProducto;
const FILTROS: Filtro[] = ["Todo", "Juego", "Entrenamiento", "Abrigo", "Accesorios"];

export default function Tienda({ productos }: { productos: Producto[] }) {
  const [filtro, setFiltro] = useState<Filtro>("Todo");
  const [elegido, setElegido] = useState<Producto | null>(null);
  const [verCarrito, setVerCarrito] = useState(false);
  const items = useCarrito();
  const cantidad = items.reduce((t, i) => t + i.cantidad, 0);
  const visibles = productos.filter((p) => filtro === "Todo" || p.categoria === filtro);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div role="radiogroup" aria-label="Categoría" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
          {FILTROS.map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={filtro === f}
              onClick={() => setFiltro(f)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
                filtro === f ? "border-gold bg-gold text-black" : "border-line text-muted hover:text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-3">
          {visibles.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setElegido(p)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-surface text-left transition-all hover:-translate-y-0.5 hover:border-gold/40 motion-reduce:hover:translate-y-0"
              >
                <FotoProducto producto={p} className="aspect-square" />
                <span className="flex flex-1 flex-col gap-1 p-4">
                  <span className="text-[11px] font-semibold tracking-widest text-gold uppercase">{p.categoria}</span>
                  <span className="line-clamp-2 font-semibold text-ink">{p.nombre}</span>
                  <span className="mt-auto pt-2 font-display text-2xl font-black text-ink">{formatearPesos(p.precio)}</span>
                  {!p.disponible && <span className="text-xs font-semibold text-crimson-bright">Sin stock</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Carrito: panel fijo en desktop */}
      <aside aria-label="Carrito" className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-6 rounded-card border border-line bg-surface p-5">
          <ContenidoCarrito productos={productos} />
        </div>
      </aside>

      {/* Carrito en mobile: botón flotante sobre el dock */}
      <AnimatePresence>
        {cantidad > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={() => setVerCarrito(true)}
            className="fixed right-4 bottom-28 z-40 flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-black shadow-glow-gold lg:hidden"
          >
            <ShoppingBag size={18} aria-hidden /> Ver carrito ({cantidad})
          </motion.button>
        )}
      </AnimatePresence>
      <Dialogo titulo="Tu carrito" abierto={verCarrito} onCerrar={() => setVerCarrito(false)}>
        <ContenidoCarrito productos={productos} sinTitulo />
      </Dialogo>

      <Dialogo titulo={elegido?.nombre ?? ""} abierto={elegido !== null} onCerrar={() => setElegido(null)}>
        {elegido && <DetalleProducto producto={elegido} onAgregado={() => setElegido(null)} />}
      </Dialogo>
    </div>
  );
}

function FotoProducto({ producto, className = "" }: { producto: Producto; className?: string }) {
  return (
    <span className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br from-surface-2 to-obsidian ${className}`}>
      {producto.foto ? (
        <Image
          src={producto.foto}
          alt=""
          fill
          sizes="(min-width: 1280px) 280px, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <Shirt size={56} strokeWidth={1.2} aria-hidden className="text-gold/40" />
      )}
      {!producto.disponible && <span className="absolute inset-0 bg-black/50" aria-hidden />}
    </span>
  );
}

function DetalleProducto({ producto, onAgregado }: { producto: Producto; onAgregado: () => void }) {
  const [talle, setTalle] = useState<string | undefined>(undefined);
  const [cant, setCant] = useState(1);
  const faltaTalle = producto.talles.length > 0 && !talle;

  return (
    <div className="flex flex-col gap-5">
      <FotoProducto producto={producto} className="aspect-video rounded-2xl" />
      <p className="text-muted">{producto.descripcion}</p>
      <p className="font-display text-4xl font-black text-ink">{formatearPesos(producto.precio)}</p>

      {producto.talles.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-neutral-200">Talle</legend>
          <div className="flex flex-wrap gap-2">
            {producto.talles.map((t) => (
              <label
                key={t}
                className="cursor-pointer rounded-xl border border-line px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-white/30 has-checked:border-gold has-checked:bg-gold has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-gold"
              >
                <input type="radio" name="talle" value={t} checked={talle === t} onChange={() => setTalle(t)} className="sr-only" />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Contador valor={cant} onCambiar={(n) => setCant(Math.max(1, Math.min(10, n)))} etiqueta={producto.nombre} />
        <button
          type="button"
          disabled={!producto.disponible || faltaTalle}
          onClick={() => {
            carrito.agregar(producto.id, talle, cant);
            onAgregado();
          }}
          className={estiloBoton("primario")}
        >
          <ShoppingBag size={16} aria-hidden />
          {!producto.disponible ? "Sin stock" : faltaTalle ? "Elegí un talle" : `Agregar · ${formatearPesos(producto.precio * cant)}`}
        </button>
      </div>
    </div>
  );
}

function Contador({ valor, onCambiar, etiqueta }: { valor: number; onCambiar: (n: number) => void; etiqueta: string }) {
  return (
    <div className="inline-flex items-center rounded-full border border-line">
      <button type="button" onClick={() => onCambiar(valor - 1)} aria-label={`Restar uno de ${etiqueta}`} className="rounded-full p-2 text-muted hover:text-ink">
        <Minus size={14} aria-hidden />
      </button>
      <span aria-live="polite" className="w-7 text-center text-sm font-bold text-ink">
        {valor}
      </span>
      <button type="button" onClick={() => onCambiar(valor + 1)} aria-label={`Sumar uno de ${etiqueta}`} className="rounded-full p-2 text-muted hover:text-ink">
        <Plus size={14} aria-hidden />
      </button>
    </div>
  );
}

function ContenidoCarrito({ productos, sinTitulo }: { productos: Producto[]; sinTitulo?: boolean }) {
  const reducir = useReducedMotion();
  const items = useCarrito();
  const [nota, setNota] = useState("");
  const [error, setError] = useState<string>();
  const [listo, setListo] = useState(false);
  const [pendiente, iniciar] = useTransition();

  // Si un producto se borró del catálogo, no se muestra ni se cobra.
  const lineas = items.flatMap((i) => {
    const p = productos.find((x) => x.id === i.productoId);
    return p ? [{ ...i, producto: p }] : [];
  });
  const total = lineas.reduce((t, l) => t + l.cantidad * l.producto.precio, 0);

  const confirmar = () =>
    iniciar(async () => {
      const r = await confirmarPedido(
        lineas.map(({ productoId, talle, cantidad }) => ({ productoId, talle, cantidad })),
        nota,
      );
      setError(r.error);
      if (r.ok) {
        carrito.vaciar();
        setNota("");
        setListo(true);
      }
    });

  return (
    <div className="flex flex-col gap-4">
      {!sinTitulo && (
        <h2 className="flex items-center gap-2 font-display text-2xl font-black text-ink uppercase">
          <ShoppingBag size={20} aria-hidden className="text-gold" /> Carrito
        </h2>
      )}

      {listo && lineas.length === 0 ? (
        <motion.div initial={reducir ? false : { opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} role="status" className="flex flex-col items-center gap-2 py-6 text-center">
          <CircleCheck size={40} aria-hidden className="text-emerald-300" />
          <p className="font-bold text-ink">¡Pedido enviado!</p>
          <p className="text-sm text-muted">Te avisamos en &quot;Mis pedidos&quot; cuando esté listo para retirar y pagar en la secretaría.</p>
          <button type="button" onClick={() => setListo(false)} className={`${estiloBoton("fantasma", true)} mt-2`}>
            Seguir comprando
          </button>
        </motion.div>
      ) : lineas.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">Todavía no agregaste nada.</p>
      ) : (
        <>
          <ul className="flex flex-col divide-y divide-line">
            {lineas.map((l) => (
              <li key={`${l.productoId}-${l.talle ?? ""}`} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{l.producto.nombre}</p>
                  <p className="text-xs text-muted">
                    {l.talle ? `Talle ${l.talle} · ` : ""}
                    {formatearPesos(l.producto.precio)}
                  </p>
                </div>
                <Contador valor={l.cantidad} onCambiar={(n) => carrito.cambiarCantidad(l.productoId, l.talle, n)} etiqueta={l.producto.nombre} />
                <button
                  type="button"
                  onClick={() => carrito.cambiarCantidad(l.productoId, l.talle, 0)}
                  aria-label={`Quitar ${l.producto.nombre}`}
                  className="rounded-full p-2 text-muted hover:text-crimson-bright"
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-neutral-200">
            Nota para la secretaría (opcional)
            <input value={nota} onChange={(e) => setNota(e.target.value)} maxLength={140} placeholder="Ej.: con número 10 en la espalda" className={estiloInput} />
          </label>
          <div className="flex items-end justify-between border-t border-line pt-4">
            <span className="text-sm text-muted">Total</span>
            <span className="font-display text-3xl font-black text-ink">{formatearPesos(total)}</span>
          </div>
          {error && (
            <p role="alert" className="rounded-2xl border border-crimson/30 bg-crimson/10 px-4 py-3 text-sm font-medium text-crimson-bright">
              {error}
            </p>
          )}
          <button type="button" onClick={confirmar} disabled={pendiente} className={estiloBoton("primario")}>
            {pendiente ? "Enviando…" : "Confirmar pedido"}
          </button>
          <p className="text-center text-xs text-muted">Sin pago online: se paga y retira en la secretaría.</p>
        </>
      )}
    </div>
  );
}
