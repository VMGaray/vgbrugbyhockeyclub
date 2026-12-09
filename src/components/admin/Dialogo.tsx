"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

type DialogoProps = {
  titulo: string;
  abierto: boolean;
  onCerrar: () => void;
  children: ReactNode;
};

/**
 * Ventana modal con <dialog> nativo: atrapa el foco, cierra con Esc
 * y devuelve el foco al botón que la abrió.
 */
export default function Dialogo({ titulo, abierto, onCerrar, children }: DialogoProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      onClose={onCerrar}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
      aria-labelledby="dialogo-titulo"
      className="m-auto max-h-[90dvh] w-[min(100%-2rem,40rem)] rounded-card border border-line bg-surface p-0 text-ink shadow-card backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {abierto && (
        <div className="p-6 md:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <h2 id="dialogo-titulo" className="font-display text-3xl font-black text-ink uppercase">
              {titulo}
            </h2>
            <button
              type="button"
              onClick={onCerrar}
              aria-label="Cerrar"
              className="rounded-full p-2 text-muted transition-colors hover:bg-white/5 hover:text-ink"
            >
              <X size={20} aria-hidden />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
