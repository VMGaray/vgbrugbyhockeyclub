import Image from "next/image";

/**
 * Foto aérea del club fija detrás de la página, con un velo claro para
 * que la tarjeta oscura del Hero resalte y los textos sigan legibles.
 * Debe renderizarse dentro de un contenedor con `isolate` para que el
 * `-z-10` quede detrás del contenido pero delante del fondo del layout.
 */
export default function FondoClub() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Image
        src="/fotoclubaerea.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
    </div>
  );
}
