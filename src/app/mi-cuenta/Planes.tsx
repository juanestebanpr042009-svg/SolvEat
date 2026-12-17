"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { planes } from "@/content/planes";
import { producto } from "@/content/producto";
import { Icono } from "@/components/Iconos";
import type { ItemPlan } from "@/content/planes";
import { activarPro, cancelarPro } from "@/app/planes/acciones";
import { contar } from "@/lib/metricas";
import { Confeti } from "@/app/food-list/ModoCocina";

const { principal, secundario } = producto.colores;
type Periodo = keyof typeof planes.pro.precios;

export type PlanVisible = { plan: "gratis" | "pro"; pruebaHasta: string | null; admin: boolean };

const fecha = (iso: string) =>
  new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", timeZone: "America/Bogota" }).format(new Date(iso));

// Tarjetas de planes. El Plan Pro se activa en modo prueba: no se cobra nada.
export function Planes({ miPlan }: { miPlan: PlanVisible }) {
  const [periodo, setPeriodo] = useState<Periodo>("mensual");
  const [abierto, setAbierto] = useState(false);
  const [bienvenida, setBienvenida] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [aviso, setAviso] = useState("");
  const [cancelando, empezar] = useTransition();
  const router = useRouter();
  const precio = planes.pro.precios[periodo];
  const esPro = miPlan.plan === "pro";

  useEffect(() => {
    if (!bienvenida) return;
    const id = setTimeout(() => setBienvenida(false), 5000);
    return () => clearTimeout(id);
  }, [bienvenida]);

  function cancelar() {
    setAviso("");
    empezar(async () => {
      const r = await cancelarPro().catch(() => ({ ok: false as const, mensaje: "No pudimos conectar 😅 Intenta otra vez." }));
      if (!r.ok) {
        setAviso(r.mensaje);
        return;
      }
      contar("plan_pro_cancelado", {});
      setConfirmar(false);
      router.refresh();
    });
  }

  return (
    <section id="planes" className="flex scroll-mt-6 flex-col gap-4" aria-label="Planes">
      <h2 className="font-serif text-2xl font-semibold">
        {esPro ? (
          <>
            Tienes el <span className="texto-brillo">{planes.pro.nombre}</span>{" "}
          </>
        ) : (
          <>
            Pásate al <span className="texto-brillo">{planes.pro.nombre}</span>{" "}
          </>
        )}
        <Icono nombre={planes.pro.icono} className="inline h-6 w-6 align-[-3px]" style={{ color: principal }} />
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Plan Gratis */}
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(28,25,23,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold">
              <Icono nombre={planes.gratis.icono} className="h-5 w-5" style={{ color: secundario }} /> {planes.gratis.nombre}
            </h3>
            {!esPro && (
              <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: `${secundario}1A`, color: secundario }}>
                Tu plan actual
              </span>
            )}
          </div>
          <p>
            <span className="font-serif text-4xl font-bold">{planes.gratis.precio}</span>
            <span className="ml-1 text-sm text-muted">para siempre</span>
          </p>
          <Lista items={planes.gratis.incluye} color={secundario} />
        </div>

        {/* Plan Pro */}
        <div
          className="relative flex flex-col gap-4 rounded-3xl border-2 bg-white p-6 shadow-[0_16px_40px_rgba(255,122,0,0.15)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,122,0,0.25)]"
          style={{ borderColor: principal }}
        >
          <span
            className="pop absolute -top-3.5 right-6 rounded-full px-3 py-1 text-xs font-bold text-white shadow"
            style={{ background: esPro ? secundario : principal, animationDelay: "300ms" }}
          >
            <Icono nombre={esPro ? "check" : "destello"} className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
            {esPro ? "Tu plan actual" : "Recomendado"}
          </span>
          <h3 className="flex items-center gap-2 font-serif text-xl font-semibold" style={{ color: principal }}>
            <Icono nombre={planes.pro.icono} className="h-5 w-5" /> {planes.pro.nombre}
          </h3>

          {esPro ? (
            <p className="rounded-2xl px-4 py-3 text-sm font-semibold" style={{ background: `${secundario}14`, color: secundario }}>
              {miPlan.admin
                ? "Cuenta administradora: Pro siempre."
                : miPlan.pruebaHasta && new Date(miPlan.pruebaHasta) > new Date()
                  ? `Prueba gratis hasta el ${fecha(miPlan.pruebaHasta)}. Modo prueba: no se cobra nada.`
                  : "Plan Pro activo. Modo prueba: no se cobra nada."}
            </p>
          ) : (
            <>
              {/* Selector Mensual / Anual */}
              <div role="radiogroup" aria-label="Forma de pago" className="relative grid grid-cols-2 rounded-full bg-stone-100 p-1 text-sm font-semibold">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-white shadow transition-transform duration-300"
                  style={{ transform: periodo === "anual" ? "translateX(100%)" : "none" }}
                />
                {(Object.keys(planes.pro.precios) as Periodo[]).map((p) => (
                  <button
                    key={p}
                    role="radio"
                    aria-checked={periodo === p}
                    onClick={() => setPeriodo(p)}
                    className="relative z-10 rounded-full py-2 transition-colors"
                    style={{ color: periodo === p ? principal : undefined }}
                  >
                    {planes.pro.precios[p].nombre}
                  </button>
                ))}
              </div>

              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span key={periodo} className="pop inline-block font-serif text-4xl font-bold">
                  {precio.valor}
                </span>
                <span className="text-sm text-muted">{precio.periodo}</span>
                {precio.etiqueta && (
                  <span className="pop rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: secundario }}>
                    {precio.etiqueta}
                  </span>
                )}
              </p>
            </>
          )}

          <Lista items={planes.pro.incluye} color={principal} />

          {!esPro ? (
            <>
              <button
                onClick={() => setAbierto(true)}
                className="boton-vivo mt-auto rounded-full py-3.5 text-lg font-bold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
                style={{ background: principal }}
              >
                Probar {planes.pro.diasDePrueba} días gratis
              </button>
              <p className="-mt-2 text-center text-xs text-muted">Modo prueba: no se cobra nada.</p>
            </>
          ) : (
            !miPlan.admin &&
            (confirmar ? (
              <div className="pop mt-auto flex flex-col gap-3 rounded-2xl bg-stone-50 p-4">
                <p className="text-sm font-semibold">¿Seguro? Volverás al {planes.gratis.nombre} y se bloquea tu menú de la semana.</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={cancelar}
                    disabled={cancelando}
                    className="boton-vivo rounded-full bg-stone-900 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"
                  >
                    {cancelando ? "Cancelando…" : "Sí, cancelar"}
                  </button>
                  <button
                    onClick={() => setConfirmar(false)}
                    className="boton-vivo rounded-full border border-border bg-white px-5 py-2.5 text-sm font-bold"
                  >
                    Seguir en Pro
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setConfirmar(true)}
                className="mt-auto rounded-full border border-border py-3 text-sm font-semibold text-muted transition hover:bg-stone-50"
              >
                Cancelar {planes.pro.nombre}
              </button>
            ))
          )}
          {aviso && <p className="text-sm text-muted">{aviso}</p>}
        </div>
      </div>

      {abierto && (
        <FormularioTarjeta
          periodo={periodo}
          alCerrar={() => setAbierto(false)}
          alActivar={() => {
            setAbierto(false);
            setBienvenida(true);
            router.refresh();
          }}
        />
      )}

      {/* ¡Bienvenido al Plan Pro! */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {bienvenida && (
          <>
            <Confeti />
            <div className="pop pointer-events-auto flex items-center gap-3 rounded-2xl bg-stone-900 px-5 py-4 text-white shadow-2xl">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ background: principal }}>
                <Icono nombre="gorro" className="h-6 w-6" />
              </span>
              <span>
                <strong className="block">¡Bienvenido al {planes.pro.nombre}!</strong>
                <span className="text-sm text-white/80">Ya tienes menú de la semana, mercado y favoritas infinitas.</span>
              </span>
              <button onClick={() => setBienvenida(false)} aria-label="Cerrar aviso" className="ml-2 rounded-full p-1.5 text-white/70 hover:bg-white/10">
                <Icono nombre="cerrar" className="h-4 w-4" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

// Formulario de tarjeta de PRUEBA.
// Los datos se revisan aquí en el navegador y se olvidan: nunca se guardan ni se mandan a ningún lado.
const TARJETA_DE_PRUEBA = "4242424242424242";

function FormularioTarjeta({
  periodo,
  alCerrar,
  alActivar,
}: {
  periodo: Periodo;
  alCerrar: () => void;
  alActivar: () => void;
}) {
  const [nombre, setNombre] = useState("");
  const [numero, setNumero] = useState("");
  const [vence, setVence] = useState("");
  const [cvc, setCvc] = useState("");
  const [error, setError] = useState("");
  const [activando, empezar] = useTransition();

  // Mientras está abierto, la página de atrás no se mueve
  useEffect(() => {
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = antes;
    };
  }, []);

  function olvidar() {
    setNumero("");
    setVence("");
    setCvc("");
  }

  function revisar(): string {
    if (!nombre.trim()) return "Escribe el nombre que sale en la tarjeta.";
    if (numero.replace(/\D/g, "") !== TARJETA_DE_PRUEBA) return "Usa la tarjeta de prueba: 4242 4242 4242 4242.";
    const m = vence.match(/^(\d{2})\/(\d{2})$/);
    const mes = m ? Number(m[1]) : 0;
    if (!m || mes < 1 || mes > 12) return "Escribe el vencimiento así: MM/AA.";
    const finDelMes = new Date(2000 + Number(m[2]), mes, 0, 23, 59, 59);
    if (finDelMes < new Date()) return "Esa tarjeta ya venció: usa una fecha futura.";
    if (!/^\d{3}$/.test(cvc)) return "El CVC son 3 números.";
    return "";
  }

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const problema = revisar();
    if (problema) {
      setError(problema);
      return;
    }
    setError("");
    olvidar(); // ya se revisó: se borra antes de seguir
    empezar(async () => {
      // no lleva ningún dato de la tarjeta
      const r = await activarPro().catch(() => ({ ok: false as const, mensaje: "No pudimos conectar 😅 Intenta otra vez." }));
      if (!r.ok) {
        setError(r.mensaje);
        return;
      }
      contar("plan_pro_activado", { dias_prueba: planes.pro.diasDePrueba, periodo });
      alActivar();
    });
  }

  const campo =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-base outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/50 p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Activar Plan Pro">
      <form
        onSubmit={enviar}
        autoComplete="off"
        className="pop flex max-h-[95vh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: principal }}>
              {planes.pro.nombre} · {planes.pro.precios[periodo].nombre}
            </p>
            <h3 className="font-serif text-2xl font-semibold">Prueba {planes.pro.diasDePrueba} días gratis</h3>
          </div>
          <button type="button" onClick={alCerrar} aria-label="Cerrar" className="rounded-full p-2 text-muted hover:bg-stone-100">
            <Icono nombre="cerrar" className="h-5 w-5" />
          </button>
        </div>

        <p className="flex items-start gap-2 rounded-2xl px-4 py-3 text-sm font-medium" style={{ background: `${secundario}14`, color: "#1f6b3e" }}>
          <Icono nombre="candado" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Modo prueba: no se cobra nada, usa <strong>4242 4242 4242 4242</strong>. No guardamos los datos de tu tarjeta.
          </span>
        </p>

        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          Nombre en la tarjeta
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} className={campo} placeholder="Como sale en la tarjeta" autoComplete="off" />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold">
          Número de la tarjeta
          <input
            value={numero}
            onChange={(e) =>
              setNumero(
                e.target.value
                  .replace(/\D/g, "")
                  .slice(0, 16)
                  .replace(/(\d{4})(?=\d)/g, "$1 "),
              )
            }
            inputMode="numeric"
            className={`${campo} font-mono tracking-wider`}
            placeholder="4242 4242 4242 4242"
            autoComplete="off"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Vence
            <input
              value={vence}
              onChange={(e) => {
                const d = e.target.value.replace(/\D/g, "").slice(0, 4);
                setVence(d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d);
              }}
              inputMode="numeric"
              className={`${campo} font-mono`}
              placeholder="MM/AA"
              autoComplete="off"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            CVC
            <input
              value={cvc}
              onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
              inputMode="numeric"
              className={`${campo} font-mono`}
              placeholder="123"
              autoComplete="off"
            />
          </label>
        </div>

        {error && (
          <p className="pop rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold" style={{ color: "#C25A00" }} role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={activando}
          className="boton-vivo rounded-full py-3.5 text-lg font-bold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)] disabled:opacity-60"
          style={{ background: principal }}
        >
          {activando ? "Activando…" : `Empezar mis ${planes.pro.diasDePrueba} días gratis`}
        </button>
        <p className="-mt-2 text-center text-xs text-muted">
          Después: {planes.pro.precios[periodo].valor} {planes.pro.precios[periodo].periodo} (por ahora no se cobra).
        </p>
      </form>
    </div>
  );
}

function Lista({ items, color }: { items: ItemPlan[]; color: string }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item.texto} className="flex items-center gap-3">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
            style={{ background: color }}
          >
            <Icono nombre={item.icono} className="h-4 w-4" />
          </span>
          <span>
            {item.texto}
            {item.pronto && (
              <span className="ml-2 rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                Muy pronto
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
