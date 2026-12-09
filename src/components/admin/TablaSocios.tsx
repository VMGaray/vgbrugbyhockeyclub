"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Download, Plus, Search } from "lucide-react";
import type { EstadoCuota, SocioResumen } from "@/lib/datos/tipos";
import { registrarPago } from "@/app/admin/acciones";
import { fechaCorta } from "@/lib/formato";
import { BotonAccion, estiloBoton } from "./Botones";
import { estiloInput } from "./Campos";
import { Insignia, Vacio } from "./Encabezado";

type Filtro = "todos" | EstadoCuota;
const FILTROS: { valor: Filtro; texto: string }[] = [
  { valor: "todos", texto: "Todos" },
  { valor: "al_dia", texto: "Al día" },
  { valor: "vencida", texto: "Vencida" },
];

/** Días entre hoy y el vencimiento (negativo si ya venció). */
function diasHasta(iso: string, hoy: string) {
  return Math.round((Date.parse(iso) - Date.parse(hoy)) / 86_400_000);
}

const sinAcentos = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function TablaSocios({ socios, hoy }: { socios: SocioResumen[]; hoy: string }) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [deporte, setDeporte] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const busquedaDiferida = useDeferredValue(busqueda);

  const conteo = useMemo(
    () => ({
      todos: socios.length,
      al_dia: socios.filter((s) => s.estadoCuota === "al_dia").length,
      vencida: socios.filter((s) => s.estadoCuota === "vencida").length,
    }),
    [socios],
  );

  const visibles = useMemo(() => {
    const q = sinAcentos(busquedaDiferida.trim());
    return socios.filter(
      (s) =>
        (filtro === "todos" || s.estadoCuota === filtro) &&
        (deporte === "Todos" || s.deporte === deporte) &&
        (!q || sinAcentos(`${s.nombre} ${s.numeroSocio} ${s.dni} ${s.email}`).includes(q)),
    );
  }, [socios, filtro, deporte, busquedaDiferida]);

  /** Descarga el listado filtrado para abrirlo en Excel / Google Sheets. */
  const exportarCSV = () => {
    const filas = [
      ["Número", "Nombre", "DNI", "Email", "Deporte", "Categoría", "Vence", "Estado"],
      ...visibles.map((s) => [s.numeroSocio, s.nombre, s.dni, s.email, s.deporte, s.categoria, s.cuotaVenceEl, s.estadoCuota === "al_dia" ? "Al día" : "Vencida"]),
    ];
    const csv = filas.map((f) => f.map((c) => `"${c.replace(/"/g, '""')}"`).join(";")).join("\n");
    // BOM para que Excel respete los acentos.
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `socios-${hoy}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Filtros */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div role="radiogroup" aria-label="Estado de la cuota" className="inline-flex self-start rounded-full border border-line bg-surface p-1">
          {FILTROS.map(({ valor, texto }) => {
            const activo = filtro === valor;
            return (
              <button
                key={valor}
                type="button"
                role="radio"
                aria-checked={activo}
                onClick={() => setFiltro(valor)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  activo ? (valor === "vencida" ? "bg-crimson text-white" : "bg-gold text-black") : "text-muted hover:text-ink"
                }`}
              >
                {texto}
                <span className={`rounded-full px-1.5 text-xs ${activo ? "bg-black/20" : "bg-white/10"}`}>{conteo[valor]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Buscar socio</span>
            <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre, DNI, número o email"
              className={`${estiloInput} pl-11`}
            />
          </label>
          <label className="sm:w-40">
            <span className="sr-only">Deporte</span>
            <select value={deporte} onChange={(e) => setDeporte(e.target.value)} className={estiloInput}>
              {["Todos", "Rugby", "Hockey"].map((d) => (
                <option key={d} className="bg-surface">
                  {d}
                </option>
              ))}
            </select>
          </label>
          <button type="button" onClick={exportarCSV} className={estiloBoton("secundario")}>
            <Download size={16} aria-hidden /> CSV
          </button>
        </div>
      </div>

      <p aria-live="polite" className="text-sm text-muted">
        {visibles.length === socios.length ? `${socios.length} socios` : `${visibles.length} de ${socios.length} socios`}
      </p>

      {visibles.length === 0 ? (
        <Vacio>Ningún socio coincide con los filtros.</Vacio>
      ) : (
        <div className="overflow-hidden rounded-card border border-line bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="hidden border-b border-line text-xs tracking-wider text-muted uppercase md:table-header-group">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Socio</th>
                <th scope="col" className="px-5 py-3 font-semibold">Deporte</th>
                <th scope="col" className="px-5 py-3 font-semibold">Vencimiento</th>
                <th scope="col" className="px-5 py-3 font-semibold">Estado</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visibles.map((s) => {
                const dias = diasHasta(s.cuotaVenceEl, hoy);
                return (
                  // En mobile cada fila se ve como tarjeta (grid); en desktop, como fila de tabla.
                  <tr key={s.id} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 p-4 transition-colors hover:bg-white/[0.02] md:table-row md:p-0">
                    <td className="md:px-5 md:py-4">
                      <p className="font-semibold text-ink">{s.nombre}</p>
                      <p className="text-xs text-muted">
                        {s.numeroSocio} · DNI {s.dni}
                      </p>
                    </td>
                    <td className="text-right md:px-5 md:py-4 md:text-left">
                      <p className="text-ink">{s.deporte}</p>
                      <p className="text-xs text-muted">{s.categoria}</p>
                    </td>
                    <td className="md:px-5 md:py-4">
                      <p className="text-ink">{fechaCorta(s.cuotaVenceEl)}</p>
                      <p className={`text-xs ${dias < 0 ? "text-crimson-bright" : dias <= 7 ? "text-gold" : "text-muted"}`}>
                        {dias < 0 ? `Hace ${-dias} días` : dias === 0 ? "Vence hoy" : `En ${dias} días`}
                      </p>
                    </td>
                    <td className="text-right md:px-5 md:py-4 md:text-left">
                      {s.estadoCuota === "al_dia" ? <Insignia tono="ok">Al día</Insignia> : <Insignia tono="peligro">Vencida</Insignia>}
                    </td>
                    <td className="col-span-2 flex justify-end md:table-cell md:px-5 md:py-4 md:text-right">
                      <BotonAccion accion={registrarPago.bind(null, s.id, 1)} icono={<Plus aria-hidden />} chico etiqueta={`Registrar pago de un mes para ${s.nombre}`}>
                        Registrar pago
                      </BotonAccion>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
