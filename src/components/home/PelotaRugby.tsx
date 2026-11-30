/**
 * Ilustración PROVISORIA para el elemento superpuesto del Hero.
 * Para reemplazarla, cambiá el contenido de este componente (SVG, <Image>, etc.)
 * manteniendo `className` para conservar el tamaño.
 */
export default function PelotaRugby({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden
      focusable="false"
    >
      <g transform="rotate(-35 60 60)">
        <ellipse cx="60" cy="60" rx="54" ry="34" fill="#fafafa" stroke="#0a0a0a" strokeWidth="4" />
        {/* Franjas del club */}
        <path d="M24 34 Q18 60 24 86" fill="none" stroke="#eab308" strokeWidth="6" />
        <path d="M96 34 Q102 60 96 86" fill="none" stroke="#eab308" strokeWidth="6" />
        <path d="M33 30 Q27 60 33 90" fill="none" stroke="#dc2626" strokeWidth="3" />
        <path d="M87 30 Q93 60 87 90" fill="none" stroke="#dc2626" strokeWidth="3" />
        {/* Costura */}
        <path d="M44 60 H76" stroke="#0a0a0a" strokeWidth="3" strokeLinecap="round" />
        {[48, 54, 60, 66, 72].map((x) => (
          <path key={x} d={`M${x} 55 V65`} stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
}
