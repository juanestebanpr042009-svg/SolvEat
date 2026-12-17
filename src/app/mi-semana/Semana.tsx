"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { recetas, type Receta } from "@/content/ejemplo";
import { producto } from "@/content/producto";
import { FotoReceta } from "@/components/FotoReceta";
import { ponerComida } from "./acciones";
import { COMIDAS, DIAS, listaDeCompras, mayuscula, type Menu } from "./semana";
import { Icono } from "@/components/Iconos";

const { principal, secundario } = producto.colores;
const LLAVE_CARRITO = "solveat-carrito";

type Casilla = { dia: string; comida: string; nombreDia: string; nombreComida: string };

export function Semana({ menuInicial, favoritas }: { menuInicial: Menu; favoritas: string[] }) {
  const [menu, setMenu] = useState<Menu>(menuInicial);
  const [abierta, setAbierta] = useState<Casilla | null>(null);
  const [aviso, setAviso] = useState("");
  const [guardando, empezar] = useTransition();

  function guardar(casilla: Casilla, recetaId: string | null) {
    const clave = `${casilla.dia}-${casilla.comida}`;
    const antes = menu;
    // Se ve de una; si falla, se devuelve como estaba.
    setMenu((m) => {
      const nuevo = { ...m };
      if (recetaId) nuevo[clave] = recetaId;
      else delete nuevo[clave];
      return nuevo;
    });
    setAbierta(null);
    setAviso("");
    empezar(async () => {
      const r = await ponerComida(casilla.dia, casilla.comida, recetaId);
      if (r.ok) setMenu(r.menu);
      else {
        setMenu(antes);
        setAviso(r.mensaje);
      }
    });
  }

  const llenas = Object.keys(menu).length;
  const cantidad = useMemo(() => listaDeCompras(menu).length, [menu]);

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold"><Icono nombre="calendario" style={{ color: secundario }} className="mr-1.5 inline h-6 w-6 align-[-4px]" />Horario de comidas</h2>
          <span className="text-sm text-muted" aria-live="polite">
            {guardando ? "Guardando…" : aviso || `${llenas} de 14 comidas planeadas`}
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-7">
          {DIAS.map((dia) => (
            <div key={dia.id} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(28,25,23,0.08)]">
              <h3 className="text-center text-sm font-semibold uppercase tracking-widest" style={{ color: secundario }}>
                {dia.nombre}
              </h3>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
                {COMIDAS.map((comida) => {
                  const receta = recetas.find((r) => r.id === menu[`${dia.id}-${comida.id}`]);
                  const casilla = { dia: dia.id, comida: comida.id, nombreDia: dia.nombre, nombreComida: comida.nombre };
                  return (
                    <div key={comida.id} className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-muted">
                        <Icono nombre={comida.icono} className="mr-1 inline h-4 w-4 align-[-3px]" />
                        {comida.nombre}
                      </span>
                      {receta ? (
                        <div key={receta.id} className="pop group overflow-hidden rounded-xl border border-border bg-white">
                          <button onClick={() => setAbierta(casilla)} className="block w-full text-left" aria-label={`Cambiar ${comida.nombre} del ${dia.nombre}`}>
                            <FotoReceta
                              receta={receta}
                              className="aspect-[4/3] w-full [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-110"
                              sizes="(max-width: 768px) 50vw, 140px"
                            />
                            <span className="block px-2 pt-1.5 text-sm font-semibold leading-tight">{receta.nombre}</span>
                            <span className="block px-2 text-xs text-muted"><Icono nombre="reloj" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{receta.tiempoMin} min</span>
                          </button>
                          <button
                            onClick={() => guardar(casilla, null)}
                            className="w-full px-2 pb-1.5 pt-1 text-left text-xs text-muted hover:underline"
                          >
                            Quitar
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setAbierta(casilla)}
                          className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border-2 border-dashed border-border text-sm font-medium text-muted transition duration-300 hover:scale-[1.03] hover:border-orange-300 hover:bg-white hover:text-orange-500"
                        >
                          + Escoger
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Link
        href="/mi-semana/compras"
        className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_30px_rgba(46,158,91,0.15)]"
      >
        <span className="flex flex-col gap-1">
          <span className="font-serif text-2xl font-semibold">
            <Icono nombre="carrito" style={{ color: secundario }} className="mr-1.5 inline h-6 w-6 align-[-4px]" />Lista de compras
          </span>
          <span className="text-muted">
            {cantidad > 0
              ? `${cantidad} ingredientes para tu semana, listos para el mercado.`
              : "Escoge recetas en el horario y aquí se arma tu lista."}
          </span>
        </span>
        <span className="shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-300 group-hover:translate-x-1" style={{ background: secundario }}>
          Ver lista →
        </span>
      </Link>

      {abierta && (
        <Selector
          casilla={abierta}
          favoritas={favoritas}
          actual={menu[`${abierta.dia}-${abierta.comida}`]}
          alEscoger={(id) => guardar(abierta, id)}
          alCerrar={() => setAbierta(null)}
        />
      )}
    </div>
  );
}

function Selector({
  casilla,
  favoritas,
  actual,
  alEscoger,
  alCerrar,
}: {
  casilla: Casilla;
  favoritas: string[];
  actual?: string;
  alEscoger: (id: string) => void;
  alCerrar: () => void;
}) {
  const favs = favoritas.map((id) => recetas.find((r) => r.id === id)).filter((r): r is Receta => !!r);
  const resto = recetas.filter((r) => !favoritas.includes(r.id));

  useEffect(() => {
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && alCerrar();
    window.addEventListener("keydown", cerrar);
    return () => window.removeEventListener("keydown", cerrar);
  }, [alCerrar]);

  const grupo = (titulo: React.ReactNode, lista: Receta[]) =>
    lista.length > 0 && (
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold text-muted">{titulo}</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {lista.map((r) => (
            <li key={r.id}>
              <button
                onClick={() => alEscoger(r.id)}
                className="flex w-full items-center gap-3 rounded-xl border p-2 text-left transition duration-200 hover:-translate-y-0.5 hover:bg-stone-50 hover:shadow-md"
                style={{ borderColor: r.id === actual ? principal : "var(--border)" }}
              >
                <FotoReceta receta={r} className="h-14 w-16 shrink-0 rounded-lg" sizes="64px" />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold leading-tight">{r.nombre}</span>
                  <span className="text-xs text-muted">
                    <Icono nombre="reloj" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{r.tiempoMin} min · {r.categoria}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );

  return (
    <div
      className="entrar fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-6"
      onClick={alCerrar}
      role="dialog"
      aria-label={`Escoger receta para ${casilla.nombreComida} del ${casilla.nombreDia}`}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col gap-5 overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: secundario }}>
              {casilla.nombreDia} · {casilla.nombreComida}
            </p>
            <h2 className="font-serif text-2xl font-semibold">¿Qué vas a comer?</h2>
          </div>
          <button onClick={alCerrar} className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-stone-50">
            <Icono nombre="cerrar" className="h-4 w-4" />
            Cerrar
          </button>
        </div>
        {grupo(
          <>
            <Icono nombre="corazon-lleno" style={{ color: principal }} className="mr-1 inline h-4 w-4 align-[-3px]" />
            Tus favoritas
          </>,
          favs,
        )}
        {grupo(favs.length ? "Todas las recetas" : "Recetas", resto)}
      </div>
    </div>
  );
}

export function ListaCompras({ menu }: { menu: Menu }) {
  const lineas = useMemo(() => listaDeCompras(menu), [menu]);
  const [marcadas, setMarcadas] = useState<string[]>([]);
  const [cargado, setCargado] = useState(false);
  const [copiado, setCopiado] = useState(false);

  // Las casillas marcadas se guardan solo en este navegador.
  useEffect(() => {
    try {
      setMarcadas(JSON.parse(localStorage.getItem(LLAVE_CARRITO) ?? "[]"));
    } catch {
      setMarcadas([]);
    }
    setCargado(true);
  }, []);

  useEffect(() => {
    if (cargado) localStorage.setItem(LLAVE_CARRITO, JSON.stringify(marcadas));
  }, [marcadas, cargado]);

  const marcar = (nombre: string) =>
    setMarcadas((m) => (m.includes(nombre) ? m.filter((x) => x !== nombre) : [...m, nombre]));

  const texto = (l: (typeof lineas)[number]) =>
    `${mayuscula(l.nombre)} · ${l.partes.map((p) => (l.partes.length > 1 ? `${p.detalle} (${p.receta})` : p.detalle)).join(" + ")}`;

  async function copiar() {
    const contenido = ["🛒 Lista de compras · SolvEat", "", ...lineas.map((l) => `☐ ${texto(l)}`)].join("\n");
    try {
      await navigator.clipboard.writeText(contenido);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-semibold">
          <Icono nombre="carrito" style={{ color: secundario }} className="mr-1.5 inline h-6 w-6 align-[-4px]" />Lista de compras
        </h2>
        {lineas.length > 0 && (
          <button
            onClick={copiar}
            className="boton-vivo inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            style={{ background: secundario }}
          >
            <Icono nombre={copiado ? "check" : "portapapeles"} className="h-4 w-4" />
            {copiado ? "¡Copiada!" : "Copiar lista"}
          </button>
        )}
      </div>

      {lineas.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-muted">
          Tu lista está vacía. Escoge recetas en el horario y aquí aparecerá todo lo que necesitas comprar.
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-white">
          {lineas.map((l) => {
            const lista = marcadas.includes(l.nombre);
            return (
              <li key={l.nombre}>
                <label className="flex cursor-pointer items-start gap-3 px-4 py-3 transition hover:bg-stone-50">
                  <input
                    type="checkbox"
                    checked={lista}
                    onChange={() => marcar(l.nombre)}
                    className={`mt-1 h-5 w-5 shrink-0 cursor-pointer ${lista ? "pop" : ""}`}
                    style={{ accentColor: secundario }}
                  />
                  <span className={`transition-colors duration-300 ${lista ? "text-muted line-through" : ""}`}>
                    <strong className="font-semibold">{mayuscula(l.nombre)}</strong>
                    <span className="text-muted"> · </span>
                    {l.partes.map((p, i) => (
                      <span key={i}>
                        {i > 0 && <span className="text-muted"> + </span>}
                        {p.detalle}
                        {l.partes.length > 1 && <span className="text-muted"> ({p.receta})</span>}
                      </span>
                    ))}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
