"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { recetas, type Receta } from "@/content/ejemplo";
import { producto } from "@/content/producto";
import { FotoReceta, CreditoFoto } from "@/components/FotoReceta";
import { Microfono } from "./Microfono";
import { ModoCocina } from "./ModoCocina";
import { contar } from "@/lib/metricas";
import { BotonFavorita } from "./BotonFavorita";
import { Icono } from "@/components/Iconos";
import {
  FILTROS,
  buscarRecetas,
  normalizar,
  todosLosIngredientes,
  type FiltroTiempo,
  type Resultado,
} from "@/lib/recetario";
import { enPantalla, escucharAsistente, tomarPendientes, type Orden } from "@/lib/asistente";
import { entender, juntar } from "@/lib/entender-cliente";

const { principal, secundario } = producto.colores;
const BOTON =
  "boton-vivo rounded-full px-7 py-3 text-base font-bold disabled:cursor-not-allowed disabled:opacity-40";
const BOTON_SECUNDARIO = `${BOTON} border border-border bg-white text-foreground hover:bg-stone-50`;
const TARJETA = "rounded-2xl border border-border bg-white shadow-[0_8px_30px_rgba(28,25,23,0.06)]";

const COLOR_CATEGORIA: Record<Receta["categoria"], string> = {
  Colombiana: secundario,
  Internacional: principal,
  Ligera: "#0E9F9A",
  Latinoamericana: "#8B5CF6",
};

// Busca la receta en YouTube (no inventamos links de videos).
const linkVideo = (r: Receta) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`receta ${r.nombre}`).replace(/%20/g, "+")}`;

function Etiquetas({ receta }: { receta: Receta }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
      <span><Icono nombre="reloj" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{receta.tiempoMin} min</span>
      <span>{receta.dificultad}</span>
      <span>{receta.porciones} porciones</span>
    </div>
  );
}

function Especial({ receta }: { receta: Receta }) {
  if (!receta.especial) return null;
  return (
    <span
      className="rounded-full px-3 py-1 text-xs font-semibold text-white"
      style={{ background: principal }}
    >
      <Icono nombre="estrella" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
      Especial
    </span>
  );
}

function Pasos({ actual }: { actual: 1 | 2 | 3 }) {
  const nombres = ["Ingredientes", "Recetas", "Paso a paso"];
  return (
    <ol className="mb-10 flex justify-center gap-2 text-xs font-medium uppercase tracking-widest text-muted">
      {nombres.map((n, i) => (
        <li key={n} className="flex items-center gap-2">
          <span style={i + 1 === actual ? { color: principal } : undefined}>{n}</span>
          {i < 2 && <span aria-hidden="true">·</span>}
        </li>
      ))}
    </ol>
  );
}

export function FoodList() {
  const [pantalla, setPantalla] = useState<1 | 2 | 3>(1);
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const [elegida, setElegida] = useState<Resultado | null>(null);
  const [aviso, setAviso] = useState<{ texto: string; tipo: "ok" | "error" } | null>(null);
  const [cocinando, setCocinando] = useState(false);
  const [filtro, setFiltro] = useState<FiltroTiempo>("todas");
  // Lo que la persona dijo que tiene pero no está en el recetario (por ejemplo "pulpo")
  const [noTenemos, setNoTenemos] = useState<string[]>([]);
  const [estadoVoz, setEstadoVoz] = useState<"listo" | "escuchando" | "entendiendo">("listo");

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("receta");
    const receta = recetas.find((r) => r.id === id);
    if (receta) {
      setElegida({ receta, tengo: [], falta: receta.ingredientes.map((i) => i.nombre) });
      setPantalla(3);
      contar("receta_abierta", { receta_id: receta.id, receta: receta.nombre, desde: "enlace" });
    }
  }, []);

  // Lo último de la lista, para las órdenes del asistente de voz
  const listaRef = useRef(lista);
  useEffect(() => {
    listaRef.current = lista;
  }, [lista]);

  // El asistente de voz puede poner ingredientes, abrir una receta y empezar a cocinar
  useEffect(() => {
    function cumplir(orden: Orden) {
      if (orden.tipo === "ingredientes") {
        setLista(orden.lista);
        setNoTenemos(orden.noTenemos ?? []);
        setFiltro("todas");
        setElegida(null);
        setCocinando(false);
        setTexto("");
        setAviso(null);
        setPantalla(2);
        window.scrollTo({ top: 0 });
      } else if (orden.tipo === "receta") {
        const receta = recetas.find((r) => r.id === orden.id);
        if (!receta) return;
        const mios = new Set(listaRef.current.map(normalizar));
        const nombres = receta.ingredientes.map((i) => i.nombre);
        setElegida({
          receta,
          tengo: nombres.filter((n) => mios.has(normalizar(n))),
          falta: nombres.filter((n) => !mios.has(normalizar(n))),
        });
        setCocinando(false);
        setPantalla(3);
        window.scrollTo({ top: 0 });
        contar("receta_abierta", { receta_id: receta.id, receta: receta.nombre, desde: "asistente" });
      } else if (orden.tipo === "cocinar") {
        const receta = recetas.find((r) => r.id === enPantalla.recetaId);
        if (!receta) return;
        contar("modo_cocina_iniciado", { receta_id: receta.id, receta: receta.nombre });
        setCocinando(true);
      }
    }
    const dejar = escucharAsistente(cumplir);
    tomarPendientes().forEach(cumplir);
    return dejar;
  }, []);

  // Le contamos al asistente qué receta se está viendo
  useEffect(() => {
    enPantalla.recetaId = pantalla === 3 && elegida ? elegida.receta.id : null;
    enPantalla.cocinando = cocinando;
  }, [pantalla, elegida, cocinando]);
  useEffect(
    () => () => {
      enPantalla.recetaId = null;
      enPantalla.cocinando = false;
    },
    [],
  );

  // Lo que se dice por el micrófono pasa por la IA (o la búsqueda de siempre si falla)
  async function agregarPorVoz(dicho: string) {
    const { tengo: encontrados, noTenemos: faltan } = await entender(dicho);
    if (faltan.length) setNoTenemos((antes) => [...new Set([...antes, ...faltan])]);
    if (encontrados.length === 0) {
      setAviso({
        texto: faltan.length
          ? `Todavía no tenemos recetas con ${juntar(faltan)}. Prueba con otro ingrediente como pollo, arroz o huevo.`
          : "No reconocí ingredientes 😅 Intenta otra vez o escríbelos.",
        tipo: "error",
      });
      return;
    }
    setLista((actual) => [...actual, ...encontrados.filter((i) => !actual.includes(i))]);
    setAviso({
      texto: `Agregué: ${encontrados.join(", ")}${faltan.length ? `. Todavía no tenemos recetas con ${juntar(faltan)}.` : ""}`,
      tipo: "ok",
    });
  }

  const sugerencias = useMemo(() => {
    const t = normalizar(texto);
    if (!t) return [];
    return todosLosIngredientes
      .filter((i) => normalizar(i).includes(t) && !lista.includes(i))
      .slice(0, 6);
  }, [texto, lista]);

  const todas = useMemo(() => buscarRecetas(lista), [lista]);
  const resultados = useMemo(() => buscarRecetas(lista, filtro), [lista, filtro]);

  function agregar(ingrediente: string) {
    const limpio = ingrediente.trim().toLowerCase();
    if (limpio && !lista.some((i) => normalizar(i) === normalizar(limpio))) {
      setLista([...lista, limpio]);
    }
    setTexto("");
  }

  function empezarDeNuevo() {
    setLista([]);
    setNoTenemos([]);
    setTexto("");
    setElegida(null);
    setPantalla(1);
  }

  function irA(p: 1 | 2 | 3) {
    setPantalla(p);
    window.scrollTo({ top: 0 });
  }

  // Pantalla 1 · Ingredientes
  if (pantalla === 1) {
    const textoNoExiste =
      texto.trim() && !todosLosIngredientes.some((i) => normalizar(i) === normalizar(texto));
    return (
      <section className="entrar mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <Pasos actual={1} />
        <h1 className="font-serif text-4xl font-semibold md:text-5xl">¿Qué tienes en la nevera?</h1>
        <p className="mt-3 text-muted">Escríbelos o toca <Icono nombre="microfono" style={{ color: principal }} className="mx-0.5 inline h-4 w-4 align-[-3px]" /> y dilos en voz alta.</p>

        <div className="relative mt-8 w-full">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") agregar(sugerencias[0] ?? texto);
            }}
            placeholder="pollo, arroz, tomate…"
            className="w-full rounded-full border border-border bg-white py-4 pl-6 pr-16 text-lg shadow-[0_8px_30px_rgba(28,25,23,0.06)] outline-none focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
            aria-label="Escribe un ingrediente"
            autoFocus
          />
          <Microfono
            onTexto={agregarPorVoz}
            onError={(m) => setAviso({ texto: m, tipo: "error" })}
            onEstado={(e) => {
              setEstadoVoz(e);
              if (e === "escuchando") setAviso(null);
            }}
          />
          {(sugerencias.length > 0 || textoNoExiste) && (
            <ul className={`absolute left-0 right-0 top-full z-10 mt-2 overflow-hidden text-left ${TARJETA}`}>
              {sugerencias.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => agregar(s)}
                    className="flex w-full items-center justify-between px-6 py-3 text-base transition hover:bg-stone-50 hover:pl-7"
                  >
                    <span className="inline-block first-letter:uppercase">{s}</span>
                    <span className="text-muted">+</span>
                  </button>
                </li>
              ))}
              {textoNoExiste && sugerencias.length === 0 && (
                <li>
                  <button
                    onClick={() => agregar(texto)}
                    className="w-full px-6 py-3 text-base text-muted hover:bg-stone-50"
                  >
                    + Agregar “{texto.trim()}”
                  </button>
                </li>
              )}
            </ul>
          )}
        </div>

        <p className="mt-4 min-h-6 text-sm font-medium" aria-live="polite">
          {estadoVoz === "escuchando" && <span style={{ color: principal }}>Te escucho… di tus ingredientes</span>}
          {estadoVoz === "entendiendo" && <span className="text-muted">Entendiendo…</span>}
          {estadoVoz === "listo" && aviso && (
            <span style={{ color: aviso.tipo === "ok" ? secundario : principal }}>{aviso.texto}</span>
          )}
        </p>

        <ul className="mt-2 flex min-h-11 flex-wrap justify-center gap-2" aria-label="Mi lista">
          {lista.map((i) => (
            <li
              key={i}
              className="pop flex items-center gap-1 rounded-full border py-1.5 pl-4 pr-1.5 text-sm font-medium"
              style={{ borderColor: secundario, color: secundario, background: "#F0F9F3" }}
            >
              <span className="inline-block first-letter:uppercase">{i}</span>
              <button
                onClick={() => setLista(lista.filter((x) => x !== i))}
                className="flex h-6 w-6 items-center justify-center rounded-full transition hover:rotate-90 hover:bg-white"
                aria-label={`Quitar ${i}`}
              >
                <Icono nombre="cerrar" className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => {
            contar("recetas_buscadas", {
              cantidad_ingredientes: lista.length,
              ingredientes: lista,
              resultados: todas.length,
            });
            setFiltro("todas");
            irA(2);
          }}
          disabled={lista.length === 0}
          className={`${BOTON} mt-6 text-white hover:opacity-90`}
          style={{ background: principal }}
        >
          Guardar
        </button>
      </section>
    );
  }

  // Pantalla 2 · Recetas
  if (pantalla === 2) {
    return (
      <section className="entrar mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <Pasos actual={2} />
        {todas.length === 0 ? (
          <>
            <h1 className="font-serif text-3xl font-semibold md:text-4xl">
              {noTenemos.length ? `Todavía no tenemos recetas con ${juntar(noTenemos)}` : "Ups, aún no tenemos recetas con eso 😅"}
            </h1>
            <p className="mt-3 text-muted">Prueba agregando otro ingrediente como pollo, arroz o huevo.</p>
            <button onClick={() => irA(1)} className={`${BOTON_SECUNDARIO} mt-8`}>
              ← Volver
            </button>
          </>
        ) : (
          <>
            <div
              className="w-full rounded-3xl px-6 py-10"
              style={{ background: "linear-gradient(120deg, #FFE7D1 0%, #FFF4EA 50%, #DDF3E6 100%)" }}
            >
              <h1 className="font-serif text-4xl font-semibold md:text-5xl">Elige una opción</h1>
              <p className="mt-3 text-stone-600">Las recetas que mejor encajan con tu nevera.</p>
              {noTenemos.length > 0 && (
                <p className="pop mx-auto mt-4 max-w-xl rounded-2xl bg-white/90 px-5 py-3 text-sm font-medium text-stone-700 shadow-sm">
                  Todavía no tenemos recetas con <strong>{juntar(noTenemos)}</strong>, pero con{" "}
                  <strong>{juntar(lista)}</strong> puedes hacer estas:
                </p>
              )}
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {lista.map((i, n) => (
                  <li
                    key={i}
                    style={{ color: secundario, animationDelay: `${n * 60}ms` }}
                    className="pop rounded-full bg-white/80 px-3 py-1 text-sm font-medium first-letter:uppercase"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="-mx-4 mt-8 flex w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:w-full md:flex-wrap md:justify-center md:overflow-visible md:px-0"
              role="group"
              aria-label="Filtrar por tiempo"
            >
              {FILTROS.map((f) => {
                const activo = filtro === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => {
                      if (activo) return;
                      setFiltro(f.id);
                      contar("filtro_tiempo", { filtro: f.nombre });
                    }}
                    aria-pressed={activo}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition duration-200 hover:-translate-y-0.5 ${
                      activo ? "pop text-white shadow-md" : "border-border bg-white text-stone-700 hover:bg-stone-50"
                    }`}
                    style={activo ? { background: principal, borderColor: principal } : undefined}
                  >
                    <Icono nombre={f.icono} className="mr-1.5 inline h-4 w-4 align-[-3px]" />
                    {f.nombre}
                  </button>
                );
              })}
            </div>
            {resultados.length === 0 ? (
              <p className="entrar mt-10 max-w-md rounded-2xl bg-orange-50 px-6 py-5 text-stone-700">
                Con ese tiempo no encontramos recetas con tus ingredientes. Prueba con más tiempo.
              </p>
            ) : (
            <ul key={filtro} className="mt-8 grid w-full gap-6 text-left md:grid-cols-3">
              {resultados.map((r, n) => (
                <li key={r.receta.id} className="entrar" style={{ animationDelay: `${150 + n * 120}ms` }}>
                  <button
                    onClick={() => {
                      setElegida(r);
                      contar("receta_abierta", { receta_id: r.receta.id, receta: r.receta.nombre, desde: "resultados" });
                      irA(3);
                    }}
                    className={`group flex h-full w-full flex-col overflow-hidden text-left transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(255,122,0,0.18)] ${TARJETA}`}
                  >
                    <span className="relative block">
                      <FotoReceta
                        receta={r.receta}
                        className="aspect-[4/3] w-full [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-110"
                        sizes="(max-width: 768px) 100vw, 340px"
                        priority={n === 0}
                      />
                      <span
                        className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white shadow"
                        style={{ background: COLOR_CATEGORIA[r.receta.categoria] }}
                      >
                        {r.receta.categoria}
                      </span>
                      <span className="absolute right-4 top-4">
                        <Especial receta={r.receta} />
                      </span>
                    </span>
                    <span
                      className="h-1.5 w-full"
                      style={{ background: COLOR_CATEGORIA[r.receta.categoria] }}
                      aria-hidden="true"
                    />
                    <span className="flex flex-1 flex-col gap-2 p-5">
                      <span className="text-sm font-semibold text-muted">{r.receta.pais}</span>
                      <span className="font-serif text-2xl font-semibold leading-tight">{r.receta.nombre}</span>
                      <span className="text-sm leading-relaxed text-stone-500">{r.receta.descripcion}</span>
                      <Etiquetas receta={r.receta} />
                      <span className="mt-auto flex flex-col gap-2 pt-3">
                        <span className="flex items-center justify-between text-sm font-semibold">
                          <span style={{ color: secundario }}>
                            Tienes {r.tengo.length} de {r.receta.ingredientes.length}
                          </span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1" style={{ color: principal }}>
                            Ver receta →
                          </span>
                        </span>
                        <span className="h-2 w-full overflow-hidden rounded-full bg-stone-100" aria-hidden="true">
                          <span
                            className="llenar block h-full rounded-full"
                            style={{
                              animationDelay: `${400 + n * 120}ms`,
                              width: `${(r.tengo.length / r.receta.ingredientes.length) * 100}%`,
                              background: secundario,
                            }}
                          />
                        </span>
                        {r.falta.length > 0 && (
                          <span className="rounded-xl bg-orange-50 px-3 py-2 text-sm text-stone-700">
                            <strong style={{ color: principal }}>Te falta:</strong> {r.falta.join(", ")}
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            )}
            <button onClick={() => irA(1)} className={`${BOTON_SECUNDARIO} mt-10`}>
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
    <article className="entrar mx-auto flex w-full max-w-3xl flex-col">
      {cocinando && <ModoCocina receta={receta} alSalir={() => setCocinando(false)} />}
      <Pasos actual={3} />
      <FotoReceta
        receta={receta}
        className="aspect-[16/10] w-full rounded-2xl"
        sizes="(max-width: 768px) 100vw, 768px"
        priority
      />
      <div className="mt-2 text-right">
        <CreditoFoto receta={receta} />
      </div>

      <header className="mt-6 flex flex-col gap-3">
        <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest" style={{ color: secundario }}>
          {receta.categoria}
          <span className="normal-case tracking-normal text-sm text-muted">{receta.pais}</span>
          <Especial receta={receta} />
        </span>
        <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">{receta.nombre}</h1>
        <Etiquetas receta={receta} />
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <BotonFavorita key={receta.id} recetaId={receta.id} />
          <a
            href={linkVideo(receta)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => contar("video_abierto", { receta_id: receta.id, receta: receta.nombre })}
            className="boton-vivo inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-bold text-foreground hover:bg-stone-50"
          >
            <Icono nombre="play" className="h-4 w-4" style={{ color: principal }} />
            Ver video
          </a>
        </div>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.6fr]">
        <section className={`h-fit p-6 ${TARJETA}`}>
          <h2 className="mb-4 font-serif text-2xl font-semibold">Ingredientes</h2>
          <ul className="flex flex-col gap-3">
            {receta.ingredientes.map((i) => (
              <li key={i.nombre} className="flex gap-3">
                <span className="mt-0.5 shrink-0" aria-label={tengo.includes(i.nombre) ? "Lo tienes" : "Te falta"}>
                  {tengo.includes(i.nombre) ? (
                    <Icono nombre="check-lleno" className="h-5 w-5" style={{ color: secundario }} />
                  ) : (
                    <Icono nombre="vacio" className="h-5 w-5 text-stone-300" />
                  )}
                </span>
                <span>{i.detalle}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <button
            onClick={() => {
              contar("modo_cocina_iniciado", { receta_id: receta.id, receta: receta.nombre });
              setCocinando(true);
            }}
            className="boton-vivo mb-8 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-lg font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.3)] hover:shadow-[0_16px_40px_rgba(255,122,0,0.45)]"
            style={{ background: principal }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <Icono nombre="gorro" className="h-6 w-6" style={{ color: principal }} />
            </span>
            Empezar a cocinar
          </button>
          <h2 className="mb-4 font-serif text-2xl font-semibold">Preparación</h2>
          <ol className="flex flex-col gap-5">
            {receta.pasos.map((paso, n) => (
              <li key={n} className="group flex gap-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white transition-transform duration-300 group-hover:scale-110"
                  style={{ background: n % 2 === 0 ? principal : secundario }}
                >
                  {n + 1}
                </span>
                <div className="flex flex-col gap-1.5 pt-1">
                  <p className="leading-relaxed">{paso.texto}</p>
                  {paso.min && (
                    <span className="self-start rounded-full bg-stone-100 px-3 py-0.5 text-xs font-medium text-stone-600">
                      <Icono nombre="reloj" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{paso.min} min
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <aside
            className="mt-10 rounded-2xl border p-6"
            style={{ borderColor: `${principal}40`, background: `${principal}0D` }}
          >
            <h3 className="mb-3 flex items-center gap-2 font-serif text-xl font-semibold">
              <Icono nombre="gorro" className="h-7 w-7" style={{ color: principal }} />
              Consejos del chef</h3>
            <ul className="flex flex-col gap-2.5">
              {receta.consejos.map((consejo) => (
                <li key={consejo} className="flex gap-2.5 text-stone-700">
                  <span style={{ color: principal }}>•</span>
                  <span className="leading-relaxed">{consejo}</span>
                </li>
              ))}
            </ul>
          </aside>

          <aside className="mt-6 rounded-2xl border border-border bg-white p-6">
            <h3 className="mb-2 flex items-center gap-2 font-serif text-xl font-semibold">
              <Icono nombre="plato" className="h-6 w-6" style={{ color: secundario }} />
              Sobre este plato</h3>
            <p className="leading-relaxed text-stone-700">{receta.descripcion}</p>
            <p className="mt-3 text-sm font-semibold text-muted">{receta.pais}</p>
          </aside>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <button onClick={() => irA(2)} className={BOTON_SECUNDARIO}>
          ← Ver recetas
        </button>
        <button onClick={empezarDeNuevo} className={`${BOTON} text-white hover:opacity-90`} style={{ background: secundario }}>
          Empezar de nuevo
        </button>
      </div>
    </article>
  );
}
