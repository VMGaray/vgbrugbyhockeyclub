import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Award, CalendarDays, CreditCard, ShoppingBag, Trophy } from "lucide-react";
import DigitalCredential from "@/components/socio/DigitalCredential";
import { AvisoCuota, ComunicadoDestacado, TarjetaResumen, TituloPortal } from "@/components/socio/Bloques";
import { Esqueleto } from "@/components/admin/Encabezado";
import { exigirSocioPagina } from "@/lib/auth/sesion";
import { repo } from "@/lib/datos/repositorio";
import { hoyISO } from "@/lib/datos/fechas";
import { cuandoRelativo, situacionCuota } from "@/lib/datos/cuota";
import { fechaCorta } from "@/lib/formato";
import { qrSvg, textoCarnet } from "@/lib/qr";

export default function SocioInicio() {
  return (
    // Los datos dependen de quién inició sesión (cookie): se leen dentro de Suspense.
    <Suspense fallback={<Esqueleto filas={3} />}>
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const sesion = await exigirSocioPagina();
  const [socio, reservas, fixture, menciones, pendientes, pedidos, avisos] = await Promise.all([
    repo.obtenerUsuario(sesion.id),
    repo.listarReservas(sesion.id),
    repo.listarFixture(),
    repo.listarMenciones(sesion.id),
    repo.listarPagosPendientes(sesion.id),
    repo.listarPedidos(sesion.id),
    repo.listarAvisos(sesion.id),
  ]);
  if (!socio) return <p className="text-muted">No encontramos tu ficha de socio. Hablá con la secretaría.</p>;

  const hoy = hoyISO();
  const cuota = situacionCuota(socio.cuotaVenceEl, hoy);
  const proximaReserva = reservas.find((r) => r.fecha >= hoy && r.estado !== "rechazada");
  const proximos = fixture.filter((p) => p.fecha >= hoy && p.deporte === socio.deporte);
  const proximoPartido = proximos.find((p) => p.categoria === socio.categoria) ?? proximos[0];
  const ultimaMencion = menciones[0];
  const importantes = avisos.filter((a) => a.importante && !a.leido);
  const pedidosAbiertos = pedidos.filter((p) => p.estado === "pendiente" || p.estado === "listo");

  return (
    <>
      <TituloPortal
        eyebrow={`Socio N° ${socio.numeroSocio}`}
        titulo={<>Hola, {socio.nombre.split(" ")[0]}</>}
        descripcion={`${socio.deporte} · ${socio.categoria}`}
      />

      {importantes[0] && <ComunicadoDestacado titulo={importantes[0].titulo} mensaje={importantes[0].mensaje} otros={importantes.length - 1} />}

      <AvisoCuota situacion={cuota} venceEl={socio.cuotaVenceEl} pagosEnRevision={pendientes.length} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section aria-label="Carnet digital" className="flex flex-col items-center gap-3 lg:col-span-5 lg:items-start">
          <DigitalCredential
            nombre={socio.nombre}
            deporte={socio.deporte}
            categoria={socio.categoria}
            cuotaAlDia={socio.estadoCuota === "al_dia"}
            numeroSocio={socio.numeroSocio}
            qrSvg={await qrSvg(textoCarnet(socio))}
            pie={`Vigente hasta el ${fechaCorta(socio.cuotaVenceEl)}`}
          />
          <p className="text-xs text-muted">Tocá el ícono del QR para mostrar tu código.</p>
        </section>

        <section aria-label="Tu resumen" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <TarjetaResumen
            href="/socio/cuota"
            icono={CreditCard}
            titulo="Cuota social"
            tono={cuota.estado === "vencida" ? "peligro" : cuota.estado === "por_vencer" ? "alerta" : "ok"}
            valor={cuota.estado === "vencida" ? "Vencida" : "Al día"}
            detalle={
              cuota.estado === "vencida"
                ? `Venció ${cuandoRelativo(cuota.dias)}`
                : `Vence ${cuandoRelativo(cuota.dias)} · ${fechaCorta(socio.cuotaVenceEl)}`
            }
          />
          <TarjetaResumen
            href="/socio/quincho"
            icono={CalendarDays}
            titulo="Quincho"
            valor={proximaReserva ? fechaCorta(proximaReserva.fecha) : "Reservar"}
            detalle={
              proximaReserva
                ? `${proximaReserva.turno} · ${proximaReserva.estado === "confirmada" ? "Confirmada" : "Pendiente de confirmación"}`
                : "Mirá los turnos libres del calendario"
            }
          />
          <TarjetaResumen
            href="/#fixture"
            icono={Trophy}
            titulo={`Próximo partido · ${socio.deporte}`}
            valor={proximoPartido ? fechaCorta(proximoPartido.fecha) : "Sin fechas"}
            detalle={
              proximoPartido
                ? `${proximoPartido.categoria} vs ${proximoPartido.rival}${proximoPartido.hora ? ` · ${proximoPartido.hora} hs` : ""}`
                : "Todavía no se cargó el fixture"
            }
          />
          <TarjetaResumen
            href="/socio/perfil#menciones"
            icono={Award}
            titulo="Menciones y premios"
            valor={menciones.length ? `${menciones.length} ${menciones.length === 1 ? "logro" : "logros"}` : "Todavía ninguno"}
            detalle={ultimaMencion ? `Último: ${ultimaMencion.titulo}` : "¡El próximo puede ser tuyo!"}
          />
        </section>
      </div>

      <Link
        href="/socio/tienda"
        className="group relative mt-8 flex items-center gap-5 overflow-hidden rounded-card border border-line bg-linear-to-r from-crimson/25 via-surface to-surface p-6 transition-colors hover:border-gold/40"
      >
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold">
          <ShoppingBag size={26} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-2xl font-black text-ink uppercase md:text-3xl">Tienda del club</span>
          <span className="block text-sm text-muted">
            {pedidosAbiertos.length
              ? `Tenés ${pedidosAbiertos.length === 1 ? "1 pedido" : `${pedidosAbiertos.length} pedidos`} en curso.`
              : "Camisetas, buzos y accesorios oficiales. Pedí online y retirá en la secretaría."}
          </span>
        </span>
        <ArrowRight size={22} aria-hidden className="shrink-0 text-neutral-500 transition-all group-hover:text-gold motion-safe:group-hover:translate-x-1" />
      </Link>
    </>
  );
}
