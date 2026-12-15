"use client";

import { useMemo, useState } from "react";
import { recetas, type Receta } from "@/content/ejemplo";
import { producto } from "@/content/producto";
import { Huevito, Tomate, Aguacate } from "@/components/Munequitos";

const { principal, secundario } = producto.colores;
const SOMBRA = "shadow-[4px_4px_0_#2B2118]";
const BOTON =
  "rounded-full border-[3px] border-foreground px-8 py-3 text-lg font-bold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 " +
  SOMBRA;

// "Limón" y "limon" cuentan igual
const normalizar = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

const todosLosIngredientes = Array.from(new Set(recetas.flatMap((r) => r.ingredientes))).sort();

type Resultado = { receta: Receta; tengo: string[]; falta: string[] };

function buscarRecetas(lista: string[]): Resultado[] {
  const mios = new Set(lista.map(normalizar));
  return recetas
    .map((receta) => {
      const tengo = receta.ingredientes.filter((i) => mios.has(normalizar(i)));
      const falta = receta.ingredientes.filter((i) => !mios.has(normalizar(i)));
      return { receta, tengo, falta };
    })
    .filter((r) => r.tengo.length > 0)
    .sort((a, b) => b.tengo.length - a.tengo.length || a.falta.length - b.falta.length)
    .slice(0, 3);
}

function Foto({ receta, indice, grande = false }: { receta: Receta; indice: number; grande?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl border-[3px] border-foreground ${
        grande ? "h-36 w-36 text-7xl" : "h-20 w-20 text-5xl"
      }`}
      style={{ background: indice % 2 === 0 ? "#FFD9B3" : "#CDEFD9" }}
      aria-hidden="true"
    >
      {receta.emoji}
    </div>
  );
}

export function FoodList() {
  const [pantalla, setPantalla] = useState<1 | 2 | 3>(1);
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const [elegida, setElegida] = useState<Resultado | null>(null);

  const sugerencias = useMemo(() => {
    const t = normalizar(texto);
    if (!t) return [];
    return todosLosIngredientes
      .filter((i) => normalizar(i).includes(t) && !lista.includes(i))
      .slice(0, 6);
  }, [texto, lista]);

  const resultados = useMemo(() => buscarRecetas(lista), [lista]);

  function agregar(ingrediente: string) {
    const limpio = ingrediente.trim().toLowerCase();
    if (limpio && !lista.some((i) => normalizar(i) === normalizar(limpio))) {
      setLista([...lista, limpio]);
    }
    setTexto("");
  }

  function empezarDeNuevo() {
    setLista([]);
    setTexto("");
    setElegida(null);
    setPantalla(1);
  }

  // Pantalla 1 · Ingredientes
  if (pantalla === 1) {
    const textoNoExiste =
      texto.trim() && !todosLosIngredientes.some((i) => normalizar(i) === normalizar(texto));
    return (
      <section className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 text-center">
        <Huevito size={90} className="flotar" />
        <h1 className="text-3xl font-extrabold md:text-4xl">¿Qué tienes en la nevera?</h1>

        <div className="relative w-full">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") agregar(sugerencias[0] ?? texto);
            }}
            placeholder="huevo, arroz, tomate…"
            className={`w-full rounded-full border-[3px] border-foreground bg-white px-6 py-4 text-lg outline-none focus:ring-4 focus:ring-orange-200 ${SOMBRA}`}
            aria-label="Escribe un ingrediente"
            autoFocus
          />
          {(sugerencias.length > 0 || textoNoExiste) && (
            <ul className="absolute left-0 right-0 top-full z-10 mt-3 overflow-hidden rounded-3xl border-[3px] border-foreground bg-white text-left">
              {sugerencias.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => agregar(s)}
                    className="w-full px-6 py-3 text-lg font-medium hover:bg-orange-50"
                  >
                    ➕ {s}
                  </button>
                </li>
              ))}
              {textoNoExiste && sugerencias.length === 0 && (
                <li>
                  <button
                    onClick={() => agregar(texto)}
                    className="w-full px-6 py-3 text-lg text-muted hover:bg-orange-50"
                  >
                    ➕ Agregar “{texto.trim()}”
                  </button>
                </li>
              )}
            </ul>
          )}
        </div>

        <ul className="flex min-h-12 flex-wrap justify-center gap-2" aria-label="Mi lista">
          {lista.map((i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded-full border-2 border-foreground py-1.5 pl-4 pr-2 font-semibold text-white"
              style={{ background: secundario }}
            >
              {i}
              <button
                onClick={() => setLista(lista.filter((x) => x !== i))}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25 hover:bg-white/40"
                aria-label={`Quitar ${i}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setPantalla(2)}
          disabled={lista.length === 0}
          className={`${BOTON} text-white`}
          style={{ background: principal }}
        >
          Guardar ➜
        </button>
      </section>
    );
  }

  // Pantalla 2 · Recetas
  if (pantalla === 2) {
    return (
      <section className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 text-center">
        <Tomate size={90} className="flotar" />
        {resultados.length === 0 ? (
          <>
            <h1 className="text-2xl font-extrabold md:text-3xl">
              Ups, aún no tenemos recetas con eso 😅
            </h1>
            <p className="text-lg text-muted">Prueba agregando otro ingrediente.</p>
            <button onClick={() => setPantalla(1)} className={`${BOTON} bg-white`}>
              ← Volver
            </button>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-extrabold md:text-4xl">Elige una opción</h1>
            <ul className="flex w-full flex-col gap-4">
              {resultados.map((r, i) => (
                <li key={r.receta.id}>
                  <button
                    onClick={() => {
                      setElegida(r);
                      setPantalla(3);
                    }}
                    className={`flex w-full items-center gap-4 rounded-3xl border-[3px] border-foreground bg-white p-4 text-left transition hover:-translate-y-0.5 ${SOMBRA}`}
                  >
                    <Foto receta={r.receta} indice={i} />
                    <span className="flex flex-col gap-1">
                      <span className="text-xl font-bold">{r.receta.nombre}</span>
                      <span className="font-medium">⏱️ {r.receta.tiempoMin} min</span>
                      <span className="text-sm text-muted">
                        Tienes {r.tengo.length} de {r.receta.ingredientes.length}
                        {r.falta.length > 0 && ` · te falta: ${r.falta.join(", ")}`}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button onClick={() => setPantalla(1)} className={`${BOTON} bg-white`}>
              ← Cambiar ingredientes
            </button>
          </>
        )}
      </section>
    );
  }

  // Pantalla 3 · Paso a paso
  if (!elegida) return null;
  const { receta, tengo } = elegida;
  return (
    <section className="mx-auto flex w-full max-w-xl flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <Foto receta={receta} indice={0} grande />
        <h1 className="text-3xl font-extrabold md:text-4xl">{receta.nombre}</h1>
        <span className="text-lg font-semibold">⏱️ {receta.tiempoMin} min</span>
      </div>

      <div className={`w-full rounded-3xl border-[3px] border-foreground bg-white p-6 ${SOMBRA}`}>
        <h2 className="mb-3 text-xl font-bold">Ingredientes</h2>
        <ul className="flex flex-col gap-2 text-lg">
          {receta.ingredientes.map((i) => (
            <li key={i}>
              {tengo.includes(i) ? "✅" : "⬜"} {i}
            </li>
          ))}
        </ul>
      </div>

      <div className={`w-full rounded-3xl border-[3px] border-foreground bg-white p-6 ${SOMBRA}`}>
        <h2 className="mb-3 text-xl font-bold">Paso a paso</h2>
        <ol className="flex flex-col gap-4">
          {receta.pasos.map((paso, n) => (
            <li key={n} className="flex gap-3 text-lg">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold text-white"
                style={{ background: n % 2 === 0 ? principal : secundario }}
              >
                {n + 1}
              </span>
              <span>{paso}</span>
            </li>
          ))}
        </ol>
      </div>

      <Aguacate size={80} className="flotar" />
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={() => setPantalla(2)} className={`${BOTON} bg-white`}>
          ← Recetas
        </button>
        <button onClick={empezarDeNuevo} className={`${BOTON} text-white`} style={{ background: secundario }}>
          Empezar de nuevo
        </button>
      </div>
    </section>
  );
}
