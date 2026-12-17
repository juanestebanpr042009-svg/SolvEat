"use client";

import { useEffect, useState, useTransition } from "react";
import { cambiarFavorita, misFavoritas, type EstadoFavoritas } from "@/app/favoritas/acciones";
import { producto } from "@/content/producto";
import { contar } from "@/lib/metricas";
import { Icono } from "@/components/Iconos";

const { principal } = producto.colores;

// Corazón para guardar la receta en "Mis favoritas" (necesita cuenta).
export function BotonFavorita({ recetaId }: { recetaId: string }) {
  const [estado, setEstado] = useState<EstadoFavoritas | null>(null);
  const [aviso, setAviso] = useState("");
  const [limite, setLimite] = useState("");
  const [guardando, empezar] = useTransition();
  const [fiesta, setFiesta] = useState(0); // sube cada vez que se guarda, para lanzar los corazoncitos

  useEffect(() => {
    misFavoritas().then(setEstado);
  }, []);

  if (!estado) {
    return <span className="block h-11 w-44 animate-pulse rounded-full bg-stone-100" />;
  }

  if (estado.tipo === "sin-cuenta") {
    return (
      <a
        href="/entrar"
        className="boton-vivo inline-flex items-center gap-2 self-start rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-stone-50"
      >
        <Icono nombre="corazon" className="h-4 w-4" style={{ color: principal }} />
        Entra para guardar en favoritas
      </a>
    );
  }

  const ids = estado.tipo === "ok" ? estado.ids : [];
  const guardada = ids.includes(recetaId);

  function tocar() {
    setAviso("");
    setLimite("");
    empezar(async () => {
      const nuevo = await cambiarFavorita(recetaId, !guardada);
      if (nuevo.tipo === "error") setAviso(nuevo.mensaje);
      else if (nuevo.tipo === "limite") setLimite(nuevo.mensaje);
      else {
        setEstado(nuevo);
        if (!guardada) {
          setFiesta((f) => f + 1);
          contar("favorita_guardada", { receta_id: recetaId });
        }
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="relative inline-flex">
      <button
        onClick={tocar}
        disabled={guardando || estado.tipo === "error"}
        aria-pressed={guardada}
        className="boton-vivo inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
        style={
          guardada
            ? { background: principal, borderColor: principal, color: "white" }
            : { borderColor: principal, color: principal }
        }
      >
        <span key={fiesta} className={`inline-block ${fiesta > 0 && guardada ? "latido" : ""}`}>
          <Icono nombre={guardada ? "corazon-lleno" : "corazon"} className="h-4 w-4" />
        </span>
        {guardada ? "Guardada en favoritas" : "Guardar en favoritas"}
      </button>
      {fiesta > 0 && guardada && (
        <span key={fiesta} aria-hidden="true">
          {[-34, -18, 0, 16, 32].map((x, i) => (
            <span
              key={x}
              className="corazoncito"
              style={{ "--x": `${x}px`, animationDelay: `${i * 50}ms`, marginLeft: -8 } as React.CSSProperties}
            >
              <Icono nombre="corazon-lleno" className="h-4 w-4" style={{ color: principal }} />
            </span>
          ))}
        </span>
      )}
      </span>
      {limite && (
        <span className="pop flex w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl bg-orange-50 px-4 py-3 text-sm text-stone-700">
          <Icono nombre="candado" className="h-4 w-4 shrink-0" style={{ color: principal }} />
          {limite}
          <a href="/mi-cuenta#planes" className="font-bold underline" style={{ color: principal }}>
            Ver Plan Pro
          </a>
        </span>
      )}
      {(aviso || estado.tipo === "error") && (
        <span className="text-sm text-muted">{aviso || (estado.tipo === "error" ? estado.mensaje : "")}</span>
      )}
    </div>
  );
}
