"use client";

import { useEffect, useRef, useState } from "react";
import type { Paso, Receta } from "@/content/ejemplo";
import { producto } from "@/content/producto";
import { contar } from "@/lib/metricas";
import { Icono } from "@/components/Iconos";
import { enPantalla, escucharAsistente } from "@/lib/asistente";

const { principal, secundario } = producto.colores;

// Modo cocina: un paso a la vez, con reloj para los pasos que tienen tiempo.
export function ModoCocina({ receta, alSalir }: { receta: Receta; alSalir: () => void }) {
  const [n, setN] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const [atras, setAtras] = useState(false); // para que el paso entre por el lado correcto
  const total = receta.pasos.length;

  // Mientras está abierto, la página de atrás no se mueve.
  useEffect(() => {
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = antes;
    };
  }, []);

  const siguiente = () => {
    setAtras(false);
    if (n + 1 < total) setN(n + 1);
    else {
      contar("receta_terminada", { receta_id: receta.id, receta: receta.nombre });
      setTerminado(true);
    }
  };

  // "Listo" por voz: el asistente pasa al siguiente paso
  const siguienteRef = useRef(siguiente);
  useEffect(() => {
    siguienteRef.current = siguiente;
  });
  useEffect(
    () =>
      escucharAsistente((orden) => {
        if (orden.tipo === "siguiente") siguienteRef.current();
      }),
    [],
  );

  // Le contamos al asistente en qué paso vas
  useEffect(() => {
    enPantalla.paso = n;
    enPantalla.terminado = terminado;
  }, [n, terminado]);
  useEffect(
    () => () => {
      enPantalla.paso = 0;
      enPantalla.terminado = false;
    },
    [],
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white" role="dialog" aria-label={`Modo cocina: ${receta.nombre}`}>
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-5 pt-5">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: secundario }}>
            <Icono nombre="gorro" className="mr-1 inline h-4 w-4 align-[-3px]" style={{ color: principal }} />
            Modo cocina
          </p>
          <p className="truncate font-serif text-lg font-semibold">{receta.nombre}</p>
        </div>
        <button
          onClick={alSalir}
          className="boton-vivo inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-5 py-3 text-sm font-medium hover:bg-stone-50"
        >
          <Icono nombre="cerrar" className="h-4 w-4" />
          Salir
        </button>
      </header>

      {terminado ? (
        <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-6 px-5 py-10 text-center">
          <Confeti />
          <span className="pop">
            <span className="rebote flex h-28 w-28 items-center justify-center rounded-full" style={{ background: principal }}>
              <Icono nombre="gorro" className="h-16 w-16 text-white" />
            </span>
          </span>
          <h2 className="entrar font-serif text-4xl font-semibold md:text-5xl" style={{ animationDelay: "150ms" }}>
            ¡Buen provecho!
          </h2>
          <p className="entrar max-w-sm text-lg text-muted" style={{ animationDelay: "300ms" }}>Terminaste {receta.nombre}. Sírvelo calientico y disfrútalo.</p>
          <button
            onClick={alSalir}
            className="boton-vivo entrar rounded-full px-9 py-4 text-lg font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
            style={{ background: principal, animationDelay: "450ms" }}
          >
            Volver a la receta
          </button>
        </section>
      ) : (
        <>
          <div className="mx-auto mt-5 w-full max-w-2xl px-5">
            <div className="mb-2 flex justify-between text-sm font-medium text-muted">
              <span>
                Paso {n + 1} de {total}
              </span>
              <span>{Math.round(((n + 1) / total) * 100)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${((n + 1) / total) * 100}%`, background: secundario }}
              />
            </div>
          </div>

          {/* La key hace que el reloj empiece de cero en cada paso */}
          <PasoActual key={n} paso={receta.pasos[n]} numero={n + 1} atras={atras} />

          <nav className="sticky bottom-0 mx-auto grid w-full max-w-2xl grid-cols-[1fr_2fr] gap-3 bg-white px-5 pb-6 pt-3">
            <button
              onClick={() => {
                setAtras(true);
                setN(n - 1);
              }}
              disabled={n === 0}
              className="boton-vivo rounded-2xl border border-border py-5 text-base font-semibold hover:bg-stone-50 disabled:opacity-30"
            >
              ← Anterior
            </button>
            <button
              onClick={siguiente}
              className="boton-vivo flex items-center justify-center gap-2 rounded-2xl py-5 text-lg font-semibold text-white"
              style={{ background: secundario }}
            >
              {n + 1 < total ? "Listo" : "Terminé"}
              <Icono nombre="check" className="h-5 w-5" />
            </button>
          </nav>
        </>
      )}
    </div>
  );
}

function PasoActual({ paso, numero, atras }: { paso: Paso; numero: number; atras: boolean }) {
  return (
    <section className={`${atras ? "deslizar-atras" : "deslizar"} mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-5 py-8 text-center`}>
      <span
        className="pop flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold text-white"
        style={{ background: numero % 2 === 1 ? principal : secundario }}
      >
        {numero}
      </span>
      <p className="max-w-xl text-2xl font-medium leading-snug md:text-3xl">{paso.texto}</p>
      {paso.min ? <Reloj key={paso.texto} minutos={paso.min} /> : <p className="text-muted">Este paso es rápido: cuando termines, toca Listo.</p>}
    </section>
  );
}

function Reloj({ minutos }: { minutos: number }) {
  const totalMs = minutos * 60_000;
  const [restante, setRestante] = useState(totalMs);
  const [corriendo, setCorriendo] = useState(false);
  const finRef = useRef(0); // hora exacta en que termina
  const audioRef = useRef<AudioContext | null>(null);
  const acabo = restante <= 0;

  useEffect(() => {
    if (!corriendo) return;
    const id = setInterval(() => {
      const quedan = Math.max(0, finRef.current - Date.now());
      setRestante(quedan);
      if (quedan === 0) {
        setCorriendo(false);
        sonarDing(audioRef.current);
        navigator.vibrate?.([300, 150, 300]);
      }
    }, 250);
    return () => clearInterval(id);
  }, [corriendo]);

  useEffect(() => () => void audioRef.current?.close(), []);

  function iniciar() {
    // El sonido se prepara con el toque, así el navegador deja que suene después.
    if (!audioRef.current) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioRef.current = Ctx ? new Ctx() : null;
    }
    void audioRef.current?.resume();
    finRef.current = Date.now() + (acabo ? totalMs : restante);
    if (acabo) setRestante(totalMs);
    setCorriendo(true);
  }

  // Gustove puede manejar el reloj por voz, igual que tocando los botones
  const iniciarRef = useRef(iniciar);
  useEffect(() => {
    iniciarRef.current = iniciar;
  });
  useEffect(
    () =>
      escucharAsistente((orden) => {
        if (orden.tipo !== "reloj") return;
        if (orden.accion === "pausar") setCorriendo(false);
        else if (orden.accion === "iniciar") iniciarRef.current();
        else {
          finRef.current = Date.now() + totalMs;
          setRestante(totalMs);
          setCorriendo(true);
        }
      }),
    [totalMs],
  );
  // Le contamos a Gustove cómo va el reloj
  useEffect(() => {
    enPantalla.reloj = { minutos, corriendo, restanteMs: restante };
  }, [minutos, corriendo, restante]);
  useEffect(
    () => () => {
      enPantalla.reloj = null;
    },
    [],
  );

  const seg = Math.ceil(restante / 1000);
  const texto = `${String(Math.floor(seg / 60)).padStart(2, "0")}:${String(seg % 60).padStart(2, "0")}`;
  const radio = 88;
  const vuelta = 2 * Math.PI * radio;
  const color = acabo ? principal : secundario;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className={`relative h-56 w-56 ${acabo ? "pulso" : ""}`}>
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
          <circle cx="100" cy="100" r={radio} fill="none" stroke="#f5f5f4" strokeWidth="12" />
          <circle
            cx="100"
            cy="100"
            r={radio}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={vuelta}
            strokeDashoffset={vuelta * (1 - restante / totalMs)}
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center" aria-live="polite">
          {acabo ? (
            <span className="text-3xl font-bold" style={{ color: principal }}>
              <Icono nombre="reloj" className="mx-auto mb-1 h-8 w-8" />
              ¡Tiempo!
            </span>
          ) : (
            <span className="font-mono text-5xl font-semibold tabular-nums">{texto}</span>
          )}
        </div>
      </div>
      {corriendo ? (
        <button
          onClick={() => setCorriendo(false)}
          className="boton-vivo inline-flex items-center gap-2 rounded-full border-2 px-10 py-4 text-lg font-semibold hover:bg-stone-50"
          style={{ borderColor: secundario, color: secundario }}
        >
          <Icono nombre="pausa" className="h-5 w-5" />
          Pausar
        </button>
      ) : (
        <button
          onClick={iniciar}
          className="boton-vivo inline-flex items-center gap-2 rounded-full px-10 py-4 text-lg font-semibold text-white"
          style={{ background: principal }}
        >
          <Icono nombre={acabo ? "reiniciar" : "play-solo"} className="h-5 w-5" />
          {acabo ? "Otra vez" : restante < totalMs ? "Seguir" : "Iniciar"}
        </button>
      )}
    </div>
  );
}

// Lluvia de confeti con los colores de la marca (solo CSS, sin librerías).
const COLORES_CONFETI = [principal, secundario, "#FFB866", "#7BD3A0", "#FFD23F"];
export function Confeti() {
  return (
    <div aria-hidden="true">
      {Array.from({ length: 70 }, (_, i) => {
        // Números "al azar" pero fijos, para que siempre se vea parecido.
        const azar = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
        return (
          <span
            key={i}
            className="confeti"
            style={{
              left: `${azar(1) * 100}%`,
              background: COLORES_CONFETI[i % COLORES_CONFETI.length],
              animationDuration: `${2.2 + azar(2) * 2}s`,
              animationDelay: `${azar(3) * 0.8}s`,
              width: `${6 + azar(4) * 8}px`,
              borderRadius: i % 3 === 0 ? "50%" : "2px",
            }}
          />
        );
      })}
    </div>
  );
}

// "Ding" hecho por el navegador: dos notas cortas, sin archivos de audio.
function sonarDing(ctx: AudioContext | null) {
  if (!ctx) return;
  [0, 0.35].forEach((retraso, i) => {
    const t = ctx.currentTime + retraso;
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = i === 0 ? 880 : 1175;
    vol.gain.setValueAtTime(0.0001, t);
    vol.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    osc.connect(vol).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.9);
  });
}
