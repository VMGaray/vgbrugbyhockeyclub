"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { informarPago } from "@/app/socio/acciones";
import { estiloBoton } from "@/components/admin/Botones";
import { Campo, Selector } from "@/components/admin/Campos";
import FormularioDialogo from "@/components/admin/FormularioDialogo";
import { formatearPesos } from "@/lib/formato";

const MESES = [1, 2, 3, 6, 12];

/** Botón + formulario para que el socio avise que pagó (queda en revisión para la comisión). */
export default function InformarPago({ cuotaMensual, mesesSugeridos = 1, deshabilitado }: { cuotaMensual: number; mesesSugeridos?: number; deshabilitado?: boolean }) {
  const [abierto, setAbierto] = useState(false);
  const sugerido = MESES.find((m) => m >= mesesSugeridos) ?? 12;

  return (
    <>
      <button type="button" onClick={() => setAbierto(true)} disabled={deshabilitado} className={`${estiloBoton("primario")} w-full`}>
        <Send size={16} aria-hidden /> Ya pagué, informar pago
      </button>
      <FormularioDialogo titulo="Informar pago" abierto={abierto} onCerrar={() => setAbierto(false)} accion={informarPago} textoGuardar="Enviar">
        <p className="text-sm text-muted">
          La comisión controla el pago y, cuando lo aprueba, tu cuota se extiende automáticamente.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Selector
            etiqueta="¿Cuántos meses pagaste?"
            name="meses"
            required
            defaultValue={String(sugerido)}
            opciones={MESES.map((m) => ({ valor: String(m), texto: `${m === 1 ? "1 mes" : `${m} meses`} · ${formatearPesos(m * cuotaMensual)}` }))}
          />
          <Selector etiqueta="¿Cómo pagaste?" name="medio" required opciones={["Transferencia", "Mercado Pago", "Efectivo"]} />
        </div>
        <Campo
          etiqueta="N° de operación o comentario (opcional)"
          name="referencia"
          maxLength={80}
          placeholder="Ej.: 3051 2283 9940"
          ayuda="Ayuda a encontrar tu transferencia más rápido."
        />
      </FormularioDialogo>
    </>
  );
}
