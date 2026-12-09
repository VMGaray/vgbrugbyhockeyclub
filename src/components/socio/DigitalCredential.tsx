"use client";

import { useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { IdCard, QrCode, ShieldCheck, ShieldAlert } from "lucide-react";
import Escudo from "@/components/Escudo";

type DigitalCredentialProps = {
  nombre: string;
  deporte: string;
  categoria: string;
  cuotaAlDia?: boolean;
  numeroSocio?: string;
  /** "Socio desde 2024", "Vence 15 dic 2026"… se muestra al pie. */
  pie?: string;
  /** QR en SVG (generado en el servidor con src/lib/qr.ts). Si está, el ícono lo muestra. */
  qrSvg?: string;
};

export default function DigitalCredential({
  nombre,
  deporte,
  categoria,
  cuotaAlDia = true,
  numeroSocio = "VGB-0412",
  pie,
  qrSvg,
}: DigitalCredentialProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [verQR, setVerQR] = useState(false);
  const reducirMovimiento = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(253, 224, 71, 0.22), transparent 60%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reducirMovimiento || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    mouseX.set(x);
    mouseY.set(y);
    rotateX.set((0.5 - y) * 16);
    rotateY.set((x - 0.5) * 16);
    glareX.set(x * 100);
    glareY.set(y * 100);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  }

  return (
    <div className="perspective-1000 w-full max-w-md">
      <motion.section
        ref={cardRef}
        aria-label="Credencial digital del socio"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={reducirMovimiento ? undefined : { rotateX, rotateY }}
        className="preserve-3d relative overflow-hidden rounded-3xl border border-gold/30 bg-linear-to-br from-neutral-900 via-black to-neutral-950 p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
      >
        {/* Franja institucional superior (Negro - Rojo - Dorado) */}
        <div aria-hidden className="absolute inset-x-0 top-0 flex h-1.5">
          <span className="w-1/3 bg-neutral-800" />
          <span className="w-1/3 bg-crimson" />
          <span className="w-1/3 bg-gold" />
        </div>

        {/* Brillo holográfico dinámico */}
        <motion.div aria-hidden style={{ background: glareBg }} className="pointer-events-none absolute inset-0 opacity-80" />

        {/* Marca de agua del escudo */}
        <div aria-hidden className="pointer-events-none absolute -right-10 -bottom-10 opacity-[0.07]">
          <Escudo size={220} className="size-56" />
        </div>

        {/* Header de la credencial */}
        <div className="relative z-10 flex items-center justify-between gap-4" style={{ transform: "translateZ(25px)" }}>
          <div className="flex items-center gap-3">
            <Escudo size={44} className="size-11 drop-shadow-[0_0_12px_rgba(234,179,8,0.4)]" />
            <div>
              <p className="font-display text-sm font-extrabold tracking-[0.2em] text-gold uppercase">VGB Rugby &amp; Hockey</p>
              <p className="font-mono text-xs text-neutral-400">SOCIO N° {numeroSocio}</p>
            </div>
          </div>
          {qrSvg ? (
            <button
              type="button"
              onClick={() => setVerQR((v) => !v)}
              aria-pressed={verQR}
              aria-label={verQR ? "Ver datos del carnet" : "Mostrar código QR"}
              title={verQR ? "Ver datos" : "Mostrar QR"}
              className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold backdrop-blur-md transition-colors hover:border-gold/50 hover:bg-gold/10"
            >
              {verQR ? <IdCard size={20} aria-hidden /> : <QrCode size={20} aria-hidden />}
            </button>
          ) : (
            <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold backdrop-blur-md">
              <QrCode size={20} aria-hidden />
            </div>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {verQR && qrSvg ? (
            <motion.div
              key="qr"
              initial={reducirMovimiento ? false : { opacity: 0, rotateY: -60 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={reducirMovimiento ? undefined : { opacity: 0, rotateY: 60 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 mt-6 flex flex-col items-center gap-3"
            >
              <div
                role="img"
                aria-label={`Código QR del socio ${numeroSocio}`}
                className="size-48 overflow-hidden rounded-2xl bg-ink p-2 [&>svg]:size-full"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
              <p className="text-center text-xs text-neutral-400">Mostralo en la entrada o en la cantina.</p>
            </motion.div>
          ) : (
            <motion.div
              key="datos"
              initial={reducirMovimiento ? false : { opacity: 0, rotateY: 60 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={reducirMovimiento ? undefined : { opacity: 0, rotateY: -60 }}
              transition={{ duration: 0.25 }}
            >
              {/* Nombre del socio */}
              <div className="relative z-10 mt-7" style={{ transform: "translateZ(35px)" }}>
                <h2 className="font-display text-3xl font-black tracking-wide text-white uppercase">{nombre}</h2>

                <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                  <div>
                    <dt className="text-[11px] font-semibold tracking-widest text-neutral-400 uppercase">Disciplina</dt>
                    <dd className="mt-0.5 font-semibold text-white">{deporte}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-widest text-neutral-400 uppercase">Categoría</dt>
                    <dd className="mt-0.5 font-semibold text-white">{categoria}</dd>
                  </div>
                </dl>
              </div>

              {/* Badge de estado */}
              <div
                className={`relative z-10 mt-6 flex items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-bold tracking-widest uppercase backdrop-blur-md ${
                  cuotaAlDia ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400" : "border-red-500/40 bg-red-500/15 text-red-400"
                }`}
                style={{ transform: "translateZ(20px)" }}
              >
                {cuotaAlDia ? <ShieldCheck size={18} aria-hidden /> : <ShieldAlert size={18} aria-hidden />}
                {cuotaAlDia ? "Cuota al día" : "Cuota impaga"}
              </div>
              {pie && <p className="relative z-10 mt-3 text-center text-xs text-neutral-400">{pie}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}
