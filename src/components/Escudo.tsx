import Image from "next/image";

/** Logo oficial del club. Si cambia el archivo, se actualiza solo acá. */
export const ESCUDO_SRC = "/escudo1.png";

type EscudoProps = {
  /** Tamaño en px (cuadrado). Para tamaños responsive, sumar clases en `className`. */
  size: number;
  className?: string;
  /**
   * Cargarlo con prioridad: solo si se ve apenas abre la página (navbar, preloader,
   * encabezados). Abajo (footer, credencial) se carga normal para no competir con la foto del hero.
   */
  preload?: boolean;
};

export default function Escudo({ size, className = "", preload = false }: EscudoProps) {
  return (
    <Image
      src={ESCUDO_SRC}
      alt="Escudo VGB Rugby y Hockey Club"
      width={size}
      height={size}
      // `priority` está deprecado en Next 16; `preload` es su reemplazo.
      preload={preload}
      className={`object-contain ${className}`}
    />
  );
}
