"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import type { Sponsor } from "@/lib/datos/tipos";
import { borrarSponsor, guardarSponsor } from "@/app/admin/acciones";
import { BotonAccion, estiloBoton } from "./Botones";
import { Campo } from "./Campos";
import { Vacio } from "./Encabezado";
import FormularioDialogo from "./FormularioDialogo";

type Edicion = null | "nuevo" | Sponsor;

export default function GestorSponsors({ sponsors }: { sponsors: Sponsor[] }) {
  const [edicion, setEdicion] = useState<Edicion>(null);
  const actual = edicion && edicion !== "nuevo" ? edicion : undefined;

  return (
    <>
      <div className="mb-6 flex justify-end">
        <button type="button" onClick={() => setEdicion("nuevo")} className={estiloBoton("primario")}>
          <Plus size={16} aria-hidden /> Nuevo sponsor
        </button>
      </div>

      {sponsors.length === 0 ? (
        <Vacio>No hay sponsors cargados. La cinta de la home se oculta hasta que agregues uno.</Vacio>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sponsors.map((s) => (
            <li key={s.id} className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
              <div className="flex h-20 items-center justify-center rounded-2xl bg-white/5">
                {s.logo ? (
                  <Image src={s.logo} alt={s.nombre} width={160} height={64} className="h-16 w-40 object-contain" />
                ) : (
                  <span className="text-sm text-muted">Sin logo</span>
                )}
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate font-bold text-ink">{s.nombre}</h2>
                  {s.url && (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1 truncate text-xs text-gold hover:text-gold-bright">
                      {s.url.replace(/^https?:\/\//, "")} <ExternalLink size={12} aria-hidden />
                    </a>
                  )}
                </div>
                <div className="flex shrink-0 gap-2">
                  <BotonAccion accion={borrarSponsor.bind(null, s.id)} icono={<Trash2 aria-hidden />} variante="fantasma" chico confirmar="¿Borrar?" etiqueta={`Borrar ${s.nombre}`}>
                    <span className="sr-only">Borrar</span>
                  </BotonAccion>
                  <button type="button" onClick={() => setEdicion(s)} className={estiloBoton("secundario", true)}>
                    <Pencil size={14} aria-hidden /> Editar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <FormularioDialogo
        titulo={actual ? "Editar sponsor" : "Nuevo sponsor"}
        abierto={edicion !== null}
        onCerrar={() => setEdicion(null)}
        accion={guardarSponsor}
        id={actual?.id}
      >
        <Campo etiqueta="Nombre" name="nombre" required defaultValue={actual?.nombre} />
        <Campo
          etiqueta="Logo (opcional)"
          name="logo"
          placeholder="/sponsors/panaderia.png"
          defaultValue={actual?.logo}
          ayuda="Copiá el archivo a public/sponsors/ y escribí su ruta. Sin logo se muestra el nombre."
        />
        <Campo etiqueta="Sitio web o Instagram (opcional)" name="url" type="url" placeholder="https://…" defaultValue={actual?.url} />
      </FormularioDialogo>
    </>
  );
}
