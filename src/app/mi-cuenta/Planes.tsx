"use client";

import { useEffect, useState } from "react";
import { planes } from "@/content/planes";
import { producto } from "@/content/producto";
import { Icono } from "@/components/Iconos";
import type { ItemPlan } from "@/content/planes";

const { principal, secundario } = producto.colores;
type Periodo = keyof typeof planes.pro.precios;

// Tarjetas de planes. Solo se muestran: todavía no se cobra nada.
export function Planes() {
  const [periodo, setPeriodo] = useState<Periodo>("mensual");
  const [aviso, setAviso] = useState(false);
  const precio = planes.pro.precios[periodo];

  useEffect(() => {
    if (!aviso) return;
    const id = setTimeout(() => setAviso(false), 3500);
    return () => clearTimeout(id);
  }, [aviso]);

  return (
    <section className="flex flex-col gap-4" aria-label="Planes">
      <h2 className="font-serif text-2xl font-semibold">
        Pásate al <span className="texto-brillo">{planes.pro.nombre}</span>{" "}
        <Icono nombre={planes.pro.icono} className="inline h-6 w-6 align-[-3px]" style={{ color: principal }} />
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Plan Gratis */}
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(28,25,23,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold">
              <Icono nombre={planes.gratis.icono} className="h-5 w-5" style={{ color: secundario }} /> {planes.gratis.nombre}
            </h3>
            <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: `${secundario}1A`, color: secundario }}>
              Tu plan actual
            </span>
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
            style={{ background: principal, animationDelay: "300ms" }}
          >
            <Icono nombre="destello" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
            Recomendado
          </span>
          <h3 className="flex items-center gap-2 font-serif text-xl font-semibold" style={{ color: principal }}>
            <Icono nombre={planes.pro.icono} className="h-5 w-5" /> {planes.pro.nombre}
          </h3>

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

          <Lista items={planes.pro.incluye} color={principal} />

          <button
            onClick={() => setAviso(true)}
            className="boton-vivo mt-auto rounded-full py-3.5 text-lg font-bold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
            style={{ background: principal }}
          >
            Probar {planes.pro.diasDePrueba} días gratis
          </button>
          <p className="-mt-2 text-center text-xs text-muted">Sin cobros por ahora.</p>
        </div>
      </div>

      {/* Aviso "Muy pronto" */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {aviso && (
          <div className="pop pointer-events-auto flex items-center gap-3 rounded-2xl bg-stone-900 px-5 py-4 text-white shadow-2xl">
            <Icono nombre="cohete" className="h-7 w-7" style={{ color: principal }} />
            <span>
              <strong className="block">Muy pronto</strong>
              <span className="text-sm text-white/80">Estamos preparando el {planes.pro.nombre}.</span>
            </span>
            <button onClick={() => setAviso(false)} aria-label="Cerrar aviso" className="ml-2 rounded-full p-1.5 text-white/70 hover:bg-white/10">
              <Icono nombre="cerrar" className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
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
          {item.texto}
        </li>
      ))}
    </ul>
  );
}
