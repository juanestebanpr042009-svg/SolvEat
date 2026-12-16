"use client";

import { useEffect, useRef, useState } from "react";
import type { Paso, Receta } from "@/content/ejemplo";
import { producto } from "@/content/producto";

const { principal, secundario } = producto.colores;

// Modo cocina: un paso a la vez, con reloj para los pasos que tienen tiempo.
export function ModoCocina({ receta, alSalir }: { receta: Receta; alSalir: () => void }) {
  const [n, setN] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const total = receta.pasos.length;

  // Mientras está abierto, la página de atrás no se mueve.
  useEffect(() => {
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = antes;
    };
  }, []);

  const siguiente = () => (n + 1 < total ? setN(n + 1) : setTerminado(true));

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white" role="dialog" aria-label={`Modo cocina: ${receta.nombre}`}>
      <header className="mx-auto flex w-full max-w-2xl items-center justify-between gap-4 px-5 pt-5">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: secundario }}>
            Modo cocina
          </p>
          <p className="truncate font-serif text-lg font-semibold">{receta.nombre}</p>
        </div>
        <button
          onClick={alSalir}
          className="shrink-0 rounded-full border border-border px-5 py-3 text-sm font-medium transition hover:bg-stone-50"
        >
          ✕ Salir
        </button>
      </header>

      {terminado ? (
        <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-6 px-5 py-10 text-center">
          <span className="text-7xl">🎉</span>
          <h2 className="font-serif text-4xl font-semibold md:text-5xl">¡Buen provecho!</h2>
          <p className="max-w-sm text-lg text-muted">Terminaste {receta.nombre}. Sírvelo calientico y disfrútalo.</p>
          <button
            onClick={alSalir}
            className="rounded-full px-9 py-4 text-lg font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)] transition hover:opacity-90"
            style={{ background: principal }}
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
          <PasoActual key={n} paso={receta.pasos[n]} numero={n + 1} />

          <nav className="sticky bottom-0 mx-auto grid w-full max-w-2xl grid-cols-[1fr_2fr] gap-3 bg-white px-5 pb-6 pt-3">
            <button
              onClick={() => setN(n - 1)}
              disabled={n === 0}
              className="rounded-2xl border border-border py-5 text-base font-semibold transition hover:bg-stone-50 disabled:opacity-30"
            >
              ← Anterior
            </button>
            <button
              onClick={siguiente}
              className="rounded-2xl py-5 text-lg font-semibold text-white transition hover:opacity-90"
              style={{ background: secundario }}
            >
              {n + 1 < total ? "Listo ✓" : "Terminé ✓"}
            </button>
          </nav>
        </>
      )}
    </div>
  );
}

function PasoActual({ paso, numero }: { paso: Paso; numero: number }) {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-5 py-8 text-center">
      <span
        className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold text-white"
        style={{ background: numero % 2 === 1 ? principal : secundario }}
      >
        {numero}
      </span>
      <p className="max-w-xl text-2xl font-medium leading-snug md:text-3xl">{paso.texto}</p>
      {paso.min ? <Reloj minutos={paso.min} /> : <p className="text-muted">Este paso es rápido: cuando termines, toca Listo.</p>}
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

  const seg = Math.ceil(restante / 1000);
  const texto = `${String(Math.floor(seg / 60)).padStart(2, "0")}:${String(seg % 60).padStart(2, "0")}`;
  const radio = 88;
  const vuelta = 2 * Math.PI * radio;
  const color = acabo ? principal : secundario;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative h-56 w-56">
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
              ¡Tiempo! ⏰
            </span>
          ) : (
            <span className="font-mono text-5xl font-semibold tabular-nums">{texto}</span>
          )}
        </div>
      </div>
      {corriendo ? (
        <button
          onClick={() => setCorriendo(false)}
          className="rounded-full border-2 px-10 py-4 text-lg font-semibold transition hover:bg-stone-50"
          style={{ borderColor: secundario, color: secundario }}
        >
          ⏸ Pausar
        </button>
      ) : (
        <button
          onClick={iniciar}
          className="rounded-full px-10 py-4 text-lg font-semibold text-white transition hover:opacity-90"
          style={{ background: principal }}
        >
          {acabo ? "↺ Otra vez" : restante < totalMs ? "▶️ Seguir" : "▶️ Iniciar"}
        </button>
      )}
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
