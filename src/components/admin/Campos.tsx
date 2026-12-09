import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

/** Estilo común de inputs del club (oscuro, borde sutil, foco dorado). */
export const estiloInput =
  "w-full rounded-2xl border border-line bg-obsidian/60 px-4 py-2.5 text-ink placeholder:text-neutral-400 transition-colors hover:border-white/20 focus:border-gold focus:outline-none";

type Base = { etiqueta: string; ayuda?: ReactNode; className?: string };

function Envoltorio({ id, etiqueta, ayuda, className, children, requerido }: Base & { id: string; children: ReactNode; requerido?: boolean }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <label htmlFor={id} className="text-sm font-semibold text-neutral-200">
        {etiqueta}
        {requerido && <span className="text-gold" aria-hidden> *</span>}
      </label>
      {children}
      {ayuda && (
        <p id={`${id}-ayuda`} className="text-xs text-muted">
          {ayuda}
        </p>
      )}
    </div>
  );
}

export function Campo({ etiqueta, ayuda, className, ...props }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Envoltorio id={id} etiqueta={etiqueta} ayuda={ayuda} className={className} requerido={props.required}>
      <input id={id} aria-describedby={ayuda ? `${id}-ayuda` : undefined} className={estiloInput} {...props} />
    </Envoltorio>
  );
}

export function AreaTexto({ etiqueta, ayuda, className, ...props }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Envoltorio id={id} etiqueta={etiqueta} ayuda={ayuda} className={className} requerido={props.required}>
      <textarea id={id} rows={3} aria-describedby={ayuda ? `${id}-ayuda` : undefined} className={estiloInput} {...props} />
    </Envoltorio>
  );
}

export function Selector({
  etiqueta,
  ayuda,
  className,
  opciones,
  ...props
}: Base & SelectHTMLAttributes<HTMLSelectElement> & { opciones: readonly (string | { valor: string; texto: string })[] }) {
  const id = useId();
  return (
    <Envoltorio id={id} etiqueta={etiqueta} ayuda={ayuda} className={className} requerido={props.required}>
      <select id={id} className={estiloInput} {...props}>
        {opciones.map((o) => {
          const { valor, texto } = typeof o === "string" ? { valor: o, texto: o } : o;
          return (
            <option key={valor} value={valor} className="bg-surface">
              {texto}
            </option>
          );
        })}
      </select>
    </Envoltorio>
  );
}
