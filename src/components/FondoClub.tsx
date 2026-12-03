/**
 * Fondo atmosférico fijo detrás de la página: grilla sutil y dos luces
 * radiales (dorada arriba a la izquierda, roja abajo a la derecha).
 * Debe renderizarse dentro de un contenedor con `isolate` para que el
 * `-z-10` quede detrás del contenido pero delante del fondo del layout.
 */
export default function FondoClub() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian">
      {/* Grilla */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-size-[64px_64px] opacity-[0.03]" />
      {/* Luces */}
      <div className="absolute -top-48 -left-48 size-[40rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -right-48 -bottom-48 size-[40rem] rounded-full bg-crimson/10 blur-3xl" />
    </div>
  );
}
