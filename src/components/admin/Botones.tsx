"use client";

import { useState, useTransition, type ReactNode } from "react";
import type { Resultado } from "@/app/admin/acciones";

const variantes = {
  primario: "bg-gold text-black hover:bg-gold-bright font-bold",
  secundario: "border border-line bg-white/5 text-ink hover:bg-white/10 font-semibold",
  peligro: "border border-crimson/30 bg-crimson/10 text-crimson-bright hover:bg-crimson/20 font-semibold",
  fantasma: "text-muted hover:bg-white/5 hover:text-ink font-semibold",
} as const;
export type Variante = keyof typeof variantes;

export const estiloBoton = (variante: Variante = "secundario", chico = false) =>
  `inline-flex items-center justify-center gap-2 rounded-full transition-all disabled:pointer-events-none disabled:opacity-50 motion-safe:active:scale-95 ${
    // pointer-coarse (pantallas táctiles): al menos 40px de alto para tocar cómodo con el dedo.
    chico ? "px-3 py-1.5 text-xs pointer-coarse:min-h-10 pointer-coarse:min-w-10 pointer-coarse:px-4" : "px-4 py-2.5 text-sm"
  } ${variantes[variante]}`;

type BotonAccionProps = {
  accion: () => Promise<Resultado>;
  children: ReactNode;
  /** Elemento de ícono ya creado (p. ej. <Check aria-hidden />): así se puede pasar desde un componente de servidor. */
  icono?: ReactNode;
  variante?: Variante;
  chico?: boolean;
  /** Si se pasa, el primer clic pide confirmación ("¿Seguro?") antes de ejecutar. */
  confirmar?: string;
  /** Texto para lectores de pantalla cuando el botón muestra solo un ícono. */
  etiqueta?: string;
};

/** Botón que llama a una Server Action y muestra el error al lado si falla. */
export function BotonAccion({ accion, children, icono, variante = "secundario", chico, confirmar, etiqueta }: BotonAccionProps) {
  const [pendiente, iniciar] = useTransition();
  const [error, setError] = useState<string>();
  const [confirmando, setConfirmando] = useState(false);

  const ejecutar = () => {
    if (confirmar && !confirmando) {
      setConfirmando(true);
      return;
    }
    setConfirmando(false);
    iniciar(async () => {
      const r = await accion();
      setError(r.error);
    });
  };

  return (
    <span className="inline-flex flex-col items-end gap-1">
      <span className="inline-flex gap-1">
        <button
          type="button"
          onClick={ejecutar}
          disabled={pendiente}
          aria-label={confirmando ? confirmar : etiqueta}
          className={estiloBoton(confirmando ? "peligro" : variante, chico)}
        >
          {icono && !confirmando && <span className={`flex ${chico ? "[&>svg]:size-3.5" : "[&>svg]:size-4"}`}>{icono}</span>}
          {pendiente ? "…" : confirmando ? confirmar : children}
        </button>
        {confirmando && (
          <button type="button" onClick={() => setConfirmando(false)} className={estiloBoton("fantasma", chico)}>
            Cancelar
          </button>
        )}
      </span>
      {error && (
        <span role="alert" className="max-w-56 text-right text-xs font-medium text-crimson-bright">
          {error}
        </span>
      )}
    </span>
  );
}
