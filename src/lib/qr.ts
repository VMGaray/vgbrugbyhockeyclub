/** Solo para el servidor: se usa desde páginas, nunca desde componentes "use client". */
import QRCode from "qrcode";

/** Código QR como SVG (texto), para dibujarlo en el carnet digital. */
export function qrSvg(texto: string) {
  return QRCode.toString(texto, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#09090b", light: "#fafafa" },
  });
}

/** Lo que lee la persona que escanea el carnet en la entrada. */
export function textoCarnet(s: { numeroSocio: string; nombre: string; deporte: string; categoria: string; cuotaVenceEl: string; estadoCuota: string }) {
  return [
    "VGB Rugby y Hockey Club",
    `Socio ${s.numeroSocio}`,
    s.nombre,
    `${s.deporte} · ${s.categoria}`,
    `Cuota ${s.estadoCuota === "al_dia" ? "al día" : "vencida"} (vence ${s.cuotaVenceEl})`,
  ].join("\n");
}
