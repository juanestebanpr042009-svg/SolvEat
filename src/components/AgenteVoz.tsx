"use client";

import { createElement, useEffect, useState } from "react";
import { producto } from "@/content/producto";

// Botón flotante del asistente de voz de SolvEat (ElevenLabs).
// El id del agente no es secreto: es público como el link de la página.
const AGENTE = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID || producto.agenteVoz;

export function AgenteVoz() {
  const [listo, setListo] = useState(false);

  useEffect(() => {
    import("@elevenlabs/convai-widget-embed").then(() => setListo(true));
  }, []);

  if (!listo || !AGENTE) return null;
  return createElement("elevenlabs-convai", {
    "agent-id": AGENTE,
    language: "es",
    // En el celular se abre como ventanita (no pantalla completa) para no perder la página
    "mobile-fullscreen": "false",
    "avatar-orb-color-1": producto.colores.principal,
    "avatar-orb-color-2": producto.colores.secundario,
  });
}
