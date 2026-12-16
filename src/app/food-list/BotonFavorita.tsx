"use client";

import { useEffect, useState, useTransition } from "react";
import { cambiarFavorita, misFavoritas, type EstadoFavoritas } from "@/app/favoritas/acciones";
import { producto } from "@/content/producto";

const { principal } = producto.colores;

// Corazón para guardar la receta en "Mis favoritas" (necesita cuenta).
export function BotonFavorita({ recetaId }: { recetaId: string }) {
  const [estado, setEstado] = useState<EstadoFavoritas | null>(null);
  const [aviso, setAviso] = useState("");
  const [guardando, empezar] = useTransition();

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
        className="inline-flex items-center gap-2 self-start rounded-full border border-border px-5 py-2.5 text-sm font-medium transition hover:bg-stone-50"
      >
        🤍 Entra para guardar en favoritas
      </a>
    );
  }

  const ids = estado.tipo === "ok" ? estado.ids : [];
  const guardada = ids.includes(recetaId);

  function tocar() {
    setAviso("");
    empezar(async () => {
      const nuevo = await cambiarFavorita(recetaId, !guardada);
      if (nuevo.tipo === "error") setAviso(nuevo.mensaje);
      else setEstado(nuevo);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={tocar}
        disabled={guardando || estado.tipo === "error"}
        aria-pressed={guardada}
        className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60"
        style={
          guardada
            ? { background: principal, borderColor: principal, color: "white" }
            : { borderColor: principal, color: principal }
        }
      >
        {guardada ? "❤️ Guardada en favoritas" : "🤍 Guardar en favoritas"}
      </button>
      {(aviso || estado.tipo === "error") && (
        <span className="text-sm text-muted">{aviso || (estado.tipo === "error" ? estado.mensaje : "")}</span>
      )}
    </div>
  );
}
