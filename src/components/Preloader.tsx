"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Escudo from "@/components/Escudo";
// Clave de sessionStorage: el script inline de layout.tsx usa la misma.
import { PRELOADER_KEY } from "@/lib/preloader";

/**
 * Entrada 0.8s + pausa corta; a los 1.5s empieza la salida (0.6s).
 * Antes eran 2.2s: en celulares con datos móviles tapaba la web más de lo necesario.
 */
const DURACION_MS = 1500;

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const reducirMovimiento = useReducedMotion();

  useEffect(() => {
    let visto = false;
    try {
      visto = sessionStorage.getItem(PRELOADER_KEY) === "1";
    } catch {
      // sessionStorage bloqueado (modo privado, etc.): mostramos igual.
    }

    // La marca se guarda al ocultar (no al montar) para que el doble
    // montaje de StrictMode en desarrollo no saltee la animación.
    const timer = setTimeout(
      () => {
        try {
          sessionStorage.setItem(PRELOADER_KEY, "1");
        } catch {}
        setVisible(false);
      },
      visto ? 0 : DURACION_MS,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          id="preloader"
          role="status"
          aria-label="Cargando VGB Rugby y Hockey Club"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          exit={{
            opacity: 0,
            pointerEvents: "none",
            transition: { duration: 0.6, ease: "easeInOut" },
          }}
        >
          <div className="overflow-hidden rounded-3xl">
            <motion.div
              initial={
                reducirMovimiento
                  ? { opacity: 0 }
                  : { y: "100%", opacity: 0 }
              }
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Escudo preload size={160} className="size-36 md:size-40" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
