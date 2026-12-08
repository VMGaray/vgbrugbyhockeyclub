"use client";

import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";

type TabsProps<T extends string> = {
  opciones: readonly T[];
  valor: T;
  onChange: (v: T) => void;
  etiqueta: string;
  /** Recibe el id del panel controlado por las pestañas. */
  children: (panelId: string, tabId: string) => ReactNode;
};

/**
 * Pestañas accesibles (patrón WAI-ARIA): flechas izquierda/derecha, Inicio y Fin
 * mueven el foco y activan la pestaña.
 */
export default function Tabs<T extends string>({ opciones, valor, onChange, etiqueta, children }: TabsProps<T>) {
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabId = (o: T) => `${base}-tab-${o}`;
  const panelId = `${base}-panel`;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = opciones.indexOf(valor);
    const destino =
      e.key === "ArrowRight" ? (i + 1) % opciones.length
      : e.key === "ArrowLeft" ? (i - 1 + opciones.length) % opciones.length
      : e.key === "Home" ? 0
      : e.key === "End" ? opciones.length - 1
      : -1;
    if (destino < 0) return;
    e.preventDefault();
    onChange(opciones[destino]);
    refs.current[destino]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label={etiqueta}
        onKeyDown={onKeyDown}
        className="mb-6 inline-flex rounded-full border border-line bg-surface p-1"
      >
        {opciones.map((o, i) => {
          const activa = o === valor;
          return (
            <button
              key={o}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={tabId(o)}
              type="button"
              role="tab"
              aria-selected={activa}
              aria-controls={panelId}
              tabIndex={activa ? 0 : -1}
              onClick={() => onChange(o)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                activa ? "bg-gold text-black" : "text-muted hover:text-ink"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {children(panelId, tabId(valor))}
    </>
  );
}
