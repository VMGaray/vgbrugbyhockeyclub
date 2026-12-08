import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

type SectionHeaderProps = {
  /** Texto chico en dorado arriba del título. */
  eyebrow: string;
  titulo: ReactNode;
  /** id del h2, para usar en aria-labelledby de la sección. */
  id?: string;
  descripcion?: ReactNode;
  /** Contenido a la derecha del título en desktop (p. ej. un link "Ver todo"). */
  accion?: ReactNode;
};

/** Encabezado de sección unificado: eyebrow + título display + bajada opcional. */
export default function SectionHeader({ eyebrow, titulo, id, descripcion, accion }: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-gold uppercase">
          <span aria-hidden className="h-px w-8 bg-gold" />
          {eyebrow}
        </p>
        <h2 id={id} className="font-display text-4xl leading-none font-black text-ink uppercase md:text-5xl">
          {titulo}
        </h2>
        {descripcion && <p className="mt-4 text-base text-muted md:text-lg">{descripcion}</p>}
      </div>
      {accion && <div className="shrink-0">{accion}</div>}
    </Reveal>
  );
}
