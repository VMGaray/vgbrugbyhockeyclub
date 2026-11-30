"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

type RevealProps = {
  children: ReactNode;
  /** Segundos de espera antes de animar (para escalonar tarjetas). */
  delay?: number;
  className?: string;
};

/**
 * Anima sus children al entrar en pantalla (una sola vez).
 * Con `prefers-reduced-motion`, `reducedMotion="user"` anula el desplazamiento
 * y deja solo un fundido. Se resuelve dentro de motion (no cambia el HTML del
 * servidor), así que no hay diferencias de hidratación.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut", delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
