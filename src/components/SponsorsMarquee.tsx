import Image from "next/image";
import Reveal from "@/components/Reveal";
import { WHATSAPP_NUMERO } from "@/lib/club";
import type { Sponsor } from "@/lib/datos/tipos";

const SPONSOR_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent("¡Hola! Me interesa sumarme como sponsor del VGB Rugby y Hockey Club.")}`;


function Logo({ nombre, logo }: Sponsor) {
  return logo ? (
    <Image
      src={logo}
      alt={nombre}
      width={160}
      height={64}
      className="h-16 w-40 object-contain opacity-60 brightness-0 invert transition duration-300 hover:opacity-100 hover:brightness-100 hover:invert-0"
    />
  ) : (
    <div className="flex h-16 w-40 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-medium text-neutral-400">
      {nombre}
    </div>
  );
}

// Los sponsors se cargan desde el panel admin (/admin/sponsors).
function Lista({ sponsors, duplicada = false }: { sponsors: Sponsor[]; duplicada?: boolean }) {
  return (
    // mx (no gap) para que cada copia mida exactamente el 50% del carril.
    <ul className="flex shrink-0" aria-hidden={duplicada || undefined}>
      {sponsors.map((s) => (
        <li key={s.id} className="mx-4 shrink-0">
          {s.url ? (
            <a href={s.url} target="_blank" rel="noopener noreferrer" tabIndex={duplicada ? -1 : undefined}>
              <Logo {...s} />
            </a>
          ) : (
            <Logo {...s} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default function SponsorsMarquee({ sponsors }: { sponsors: Sponsor[] }) {
  if (sponsors.length === 0) return null;
  return (
    <section id="sponsors" aria-labelledby="sponsors-titulo" className="scroll-mt-24 pt-16 pb-4 md:pt-20">
      <Reveal>
        <h2
          id="sponsors-titulo"
          className="mb-6 px-4 text-center text-sm font-semibold tracking-widest text-neutral-400 uppercase"
        >
          Nos acompañan
        </h2>
      </Reveal>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          <Lista sponsors={sponsors} />
          <Lista sponsors={sponsors} duplicada />
        </div>
      </div>
      <p className="mt-6 px-4 text-center text-sm text-muted">
        ¿Tu empresa quiere acompañar al club?{" "}
        <a
          href={SPONSOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:text-gold-bright"
        >
          Sumate como sponsor
        </a>
      </p>
    </section>
  );
}
