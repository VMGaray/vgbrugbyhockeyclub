"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

/** Foto que se muestra si la original todavía no fue copiada a `public/fotos/`. */
export const FOTO_RESPALDO = "/fotoclubaerea.jpg";

type FotoConRespaldoProps = Omit<ImageProps, "src" | "onError"> & {
  /** Ruta en /public, p. ej. "/fotos/rugby.jpg". */
  src: string;
  /** Foto alternativa si `src` no carga. */
  respaldo?: string;
};

/**
 * `next/image` con respaldo: si el archivo falla (404 o formato inválido),
 * cae a `respaldo`. Se guarda qué `src` falló en vez de un booleano para que,
 * si el `src` cambia, se vuelva a intentar con la foto nueva sin un efecto.
 */
export default function FotoConRespaldo({
  src,
  respaldo = FOTO_RESPALDO,
  alt,
  ...props
}: FotoConRespaldoProps) {
  const [srcFallido, setSrcFallido] = useState<string | null>(null);
  const actual = srcFallido === src ? respaldo : src;

  return (
    <Image
      {...props}
      // key: al pasar al respaldo, se monta una imagen nueva (sin estado de error previo).
      key={actual}
      src={actual}
      alt={alt}
      onError={() => {
        if (actual !== respaldo) setSrcFallido(src);
      }}
    />
  );
}
