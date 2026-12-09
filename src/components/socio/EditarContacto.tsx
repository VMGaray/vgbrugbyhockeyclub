"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { actualizarContacto } from "@/app/socio/acciones";
import { estiloBoton } from "@/components/admin/Botones";
import { Campo } from "@/components/admin/Campos";
import FormularioDialogo from "@/components/admin/FormularioDialogo";

export default function EditarContacto({ email, telefono }: { email: string; telefono?: string }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setAbierto(true)} className={estiloBoton("secundario", true)}>
        <Pencil size={14} aria-hidden /> Editar contacto
      </button>
      <FormularioDialogo titulo="Mis datos de contacto" abierto={abierto} onCerrar={() => setAbierto(false)} accion={actualizarContacto}>
        <Campo
          etiqueta="Email"
          name="email"
          type="email"
          required
          defaultValue={email}
          autoComplete="email"
          ayuda="Es también el usuario con el que ingresás al portal."
        />
        <Campo etiqueta="Teléfono (opcional)" name="telefono" type="tel" defaultValue={telefono} autoComplete="tel" placeholder="3546 00-0000" />
      </FormularioDialogo>
    </>
  );
}
