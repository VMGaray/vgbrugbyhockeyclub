/**
 * Ilustración PROVISORIA de palo de hockey sobre césped + bocha.
 * Para reemplazarla, cambiá el contenido de este componente
 * manteniendo `className` para conservar el tamaño.
 */
const curva = "M46 148 C45 172 40 186 25 186 C15 186 11 178 12 169";

export default function PaloHockey({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 200" className={className} aria-hidden focusable="false">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Contorno claro para que se lea sobre la tarjeta oscura */}
        <path d={`M51 10 L46 148 ${curva.slice(7)}`} stroke="#fafafa" strokeWidth="17" />
        {/* Cuerpo */}
        <path d={`M51 10 L46 148 ${curva.slice(7)}`} stroke="#0a0a0a" strokeWidth="11" />
        {/* Cabeza (curva) en amarillo */}
        <path d={curva} stroke="#eab308" strokeWidth="11" />
        <path d="M46.6 132 L46.1 146" stroke="#dc2626" strokeWidth="11" strokeLinecap="butt" />
        {/* Grip rojo con encintado */}
        <path d="M51 12 L49.4 58" stroke="#dc2626" strokeWidth="11" />
        {[20, 30, 40, 50].map((y) => (
          <path key={y} d={`M45 ${y + 3} L55.5 ${y - 3}`} stroke="#fafafa" strokeWidth="1.6" />
        ))}
      </g>
      {/* Bocha */}
      <circle cx="68" cy="181" r="10" fill="#fafafa" stroke="#0a0a0a" strokeWidth="3" />
      <path d="M62 176 Q68 181 62 187 M74 176 Q68 181 74 187" fill="none" stroke="#d4d4d4" strokeWidth="1.5" />
    </svg>
  );
}
