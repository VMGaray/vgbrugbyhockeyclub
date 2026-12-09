"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopiarTexto({ texto, etiqueta }: { texto: string; etiqueta: string }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <button
      type="button"
      aria-label={copiado ? "Copiado" : etiqueta}
      title={etiqueta}
      onClick={async () => {
        await navigator.clipboard.writeText(texto);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 1800);
      }}
      className="rounded-full p-2 text-muted transition-colors hover:bg-white/10 hover:text-gold"
    >
      {copiado ? <Check size={16} aria-hidden className="text-emerald-400" /> : <Copy size={16} aria-hidden />}
    </button>
  );
}
