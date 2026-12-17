"use client";

import { useEffect, useRef, useState } from "react";
import { producto } from "@/content/producto";
import { Icono } from "@/components/Iconos";

const { principal } = producto.colores;
const MAX_SEGUNDOS = 15;

type Estado = "listo" | "escuchando" | "entendiendo";

// Botón 🎤: graba la voz, la manda a /api/voz (ElevenLabs) y entrega el texto.
export function Microfono({
  onTexto,
  onError,
  onEstado,
}: {
  onTexto: (texto: string) => void | Promise<void>;
  onError: (mensaje: string) => void;
  onEstado: (estado: Estado) => void;
}) {
  const [estado, setEstado] = useState<Estado>("listo");
  const [disponible, setDisponible] = useState(false);
  const grabadora = useRef<MediaRecorder | null>(null);
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setDisponible(typeof window !== "undefined" && "MediaRecorder" in window && !!navigator.mediaDevices);
    return () => {
      if (temporizador.current) clearTimeout(temporizador.current);
      grabadora.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  function cambiar(e: Estado) {
    setEstado(e);
    onEstado(e);
  }

  async function empezar() {
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      onError("Necesito permiso para usar el micrófono. También puedes escribir tus ingredientes.");
      return;
    }
    const rec = new MediaRecorder(stream);
    const pedazos: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size > 0 && pedazos.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      if (temporizador.current) clearTimeout(temporizador.current);
      cambiar("entendiendo");
      try {
        const audio = new Blob(pedazos, { type: rec.mimeType || "audio/webm" });
        const datos = new FormData();
        datos.append("audio", audio);
        const res = await fetch("/api/voz", { method: "POST", body: datos });
        const json = (await res.json()) as { texto?: string; error?: string };
        if (!res.ok) throw new Error(json.error);
        await onTexto(json.texto ?? "");
      } catch {
        onError("Uy, no pude entender el audio 😅 Intenta otra vez o escribe tus ingredientes.");
      } finally {
        cambiar("listo");
      }
    };
    grabadora.current = rec;
    rec.start();
    cambiar("escuchando");
    temporizador.current = setTimeout(() => rec.state === "recording" && rec.stop(), MAX_SEGUNDOS * 1000);
  }

  function tocar() {
    if (estado === "escuchando") grabadora.current?.stop();
    else if (estado === "listo") empezar();
  }

  if (!disponible) return null;

  const escuchando = estado === "escuchando";
  return (
    <button
      type="button"
      onClick={tocar}
      disabled={estado === "entendiendo"}
      aria-label={escuchando ? "Parar de grabar" : "Decir mis ingredientes por voz"}
      aria-pressed={escuchando}
      className={`absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition disabled:opacity-60 ${
        escuchando ? "animate-pulse text-white shadow-[0_0_0_6px_rgba(255,122,0,0.25)]" : "bg-stone-100 text-stone-700 hover:bg-stone-200"
      }`}
      style={escuchando ? { background: principal } : undefined}
    >
      <Icono
        nombre={estado === "entendiendo" ? "cargando" : escuchando ? "pausa" : "microfono"}
        className={`h-6 w-6 ${estado === "entendiendo" ? "animate-spin" : ""}`}
      />
    </button>
  );
}
