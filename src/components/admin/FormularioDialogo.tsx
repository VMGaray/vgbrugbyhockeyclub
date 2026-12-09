"use client";

import { startTransition, useActionState, type ReactNode } from "react";
import { Save } from "lucide-react";
import type { Resultado } from "@/app/admin/acciones";
import Dialogo from "./Dialogo";
import { estiloBoton } from "./Botones";

type Props = {
  titulo: string;
  abierto: boolean;
  onCerrar: () => void;
  accion: (previo: Resultado, fd: FormData) => Promise<Resultado>;
  /** Id del registro que se edita (vacío al crear). */
  id?: string;
  textoGuardar?: string;
  children: ReactNode;
};

/** Diálogo con formulario conectado a una Server Action; se cierra solo si guardó bien. */
export default function FormularioDialogo({ titulo, abierto, onCerrar, ...resto }: Props) {
  return (
    <Dialogo titulo={titulo} abierto={abierto} onCerrar={onCerrar}>
      {/* Dialogo monta el contenido solo cuando está abierto: cada apertura arranca sin errores viejos. */}
      <Formulario onCerrar={onCerrar} {...resto} />
    </Dialogo>
  );
}

function Formulario({ onCerrar, accion, id, textoGuardar = "Guardar", children }: Omit<Props, "titulo" | "abierto">) {
  const [estado, enviar, pendiente] = useActionState<Resultado, FormData>(async (previo, fd) => {
    const r = await accion(previo, fd);
    if (r.ok) onCerrar();
    return r;
  }, {});

  return (
    <form
      // onSubmit en vez de action={…}: React vacía el formulario después de cada envío
      // y, si hubo un error de validación, el usuario perdería lo que escribió.
      onSubmit={(e) => {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        startTransition(() => enviar(datos));
      }}
      className="flex flex-col gap-4"
    >
      {id && <input type="hidden" name="id" value={id} />}
      {children}
      {estado.error && (
        <p role="alert" className="rounded-2xl border border-crimson/30 bg-crimson/10 px-4 py-3 text-sm font-medium text-crimson-bright">
          {estado.error}
        </p>
      )}
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" onClick={onCerrar} className={estiloBoton("fantasma")}>
          Cancelar
        </button>
        <button type="submit" disabled={pendiente} className={estiloBoton("primario")}>
          <Save size={16} aria-hidden />
          {pendiente ? "Guardando…" : textoGuardar}
        </button>
      </div>
    </form>
  );
}
