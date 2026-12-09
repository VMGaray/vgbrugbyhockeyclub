import { FlaskConical } from "lucide-react";
import { MODO_DEMO } from "@/lib/sitio";

/**
 * Aviso de "versión de prueba" para el login, el portal y el panel.
 * Los datos viven en la memoria del servidor: en Vercel se reinician solos cada tanto.
 */
export default function AvisoDemo({ className = "" }: { className?: string }) {
  if (!MODO_DEMO) return null;
  return (
    <p
      role="note"
      className={`flex items-start gap-2 rounded-2xl border border-gold/30 bg-gold/10 px-4 py-2.5 text-sm text-ink ${className}`}
    >
      <FlaskConical size={16} aria-hidden className="mt-0.5 shrink-0 text-gold" />
      <span>
        <strong className="font-semibold text-gold">Versión de prueba.</strong> Los datos son de ejemplo y lo que
        cargues se puede borrar solo en cualquier momento.
      </span>
    </p>
  );
}
