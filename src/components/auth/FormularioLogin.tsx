"use client";

import { useActionState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { LogIn, ShieldCheck, User } from "lucide-react";
import { iniciarSesion, type EstadoLogin } from "@/lib/auth/acciones";
import { CREDENCIALES_DEMO } from "@/lib/datos/demo";
import { Campo } from "@/components/admin/Campos";

export default function FormularioLogin() {
  const siguiente = useSearchParams().get("siguiente") ?? "";
  const [estado, accion, pendiente] = useActionState<EstadoLogin, FormData>(iniciarSesion, {});
  const form = useRef<HTMLFormElement>(null);

  /** Completa el formulario con un usuario de prueba y lo envía. */
  const entrarComo = (tipo: keyof typeof CREDENCIALES_DEMO) => {
    const f = form.current;
    if (!f) return;
    (f.elements.namedItem("email") as HTMLInputElement).value = CREDENCIALES_DEMO[tipo].email;
    (f.elements.namedItem("password") as HTMLInputElement).value = CREDENCIALES_DEMO[tipo].password;
    f.requestSubmit();
  };

  return (
    <>
      <form ref={form} action={accion} className="flex flex-col gap-4">
        <input type="hidden" name="siguiente" value={siguiente} />
        <Campo etiqueta="Email" name="email" type="email" autoComplete="email" required defaultValue={estado.email} />
        <Campo etiqueta="Contraseña" name="password" type="password" autoComplete="current-password" required />

        <p role="alert" aria-live="polite" className="min-h-5 text-sm font-medium text-crimson-bright">
          {estado.error}
        </p>

        <button
          type="submit"
          disabled={pendiente}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-black transition-all hover:bg-gold-bright disabled:opacity-60 motion-safe:active:scale-[0.98]"
        >
          <LogIn size={18} aria-hidden />
          {pendiente ? "Ingresando…" : "Ingresar"}
        </button>
      </form>

      <div className="mt-8 border-t border-line pt-6">
        <p className="mb-3 text-xs font-semibold tracking-widest text-muted uppercase">Acceso de prueba</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => entrarComo("socio")}
            disabled={pendiente}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/5 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold/40 hover:text-gold"
          >
            <User size={16} aria-hidden /> Socio
          </button>
          <button
            type="button"
            onClick={() => entrarComo("admin")}
            disabled={pendiente}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/5 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold/40 hover:text-gold"
          >
            <ShieldCheck size={16} aria-hidden /> Admin
          </button>
        </div>
        <p className="mt-3 text-xs text-muted">
          Socio: {CREDENCIALES_DEMO.socio.email} / {CREDENCIALES_DEMO.socio.password} · Admin:{" "}
          {CREDENCIALES_DEMO.admin.email} / {CREDENCIALES_DEMO.admin.password}
        </p>
      </div>
    </>
  );
}
