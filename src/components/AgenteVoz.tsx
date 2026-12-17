"use client";

import { createElement, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { producto } from "@/content/producto";
import { recetas, type Receta } from "@/content/ejemplo";
import { buscarRecetas, recetaPorNombre } from "@/lib/recetario";
import { entender, juntar } from "@/lib/entender-cliente";
import { enPantalla, enviarOrden, type Orden } from "@/lib/asistente";
import { contar } from "@/lib/metricas";
import { Icono } from "@/components/Iconos";

// Botón flotante del asistente de voz de SolvEat (ElevenLabs).
// El id del agente no es secreto: es público como el link de la página.
const NOMBRE = producto.nombreAsistente;
const AGENTE = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID || producto.agenteVoz;

type Parametros = Record<string, unknown>;

// Lee lo que mandó el asistente aunque el parámetro tenga otro nombre o mayúsculas
function leer(parametros: Parametros | undefined, nombre: string): string {
  if (!parametros || typeof parametros !== "object") return typeof parametros === "string" ? parametros : "";
  const valor =
    parametros[nombre] ??
    Object.entries(parametros).find(([k]) => k.toLowerCase().includes(nombre.slice(0, 5)))?.[1] ??
    Object.values(parametros).find((v) => typeof v === "string" || Array.isArray(v));
  return Array.isArray(valor) ? valor.join(", ") : String(valor ?? "");
}

// "Poner ingredientes", "poner_ingredientes" y "ponerIngredientes" cuentan igual
const clave = (nombre: string) => nombre.toLowerCase().replace(/[^a-z]/g, "");

const lista = (cosas: string[]) => (cosas.length ? cosas.join(", ") : "nada");

function decirPaso(receta: Receta, n: number) {
  const paso = receta.pasos[n];
  const reloj = paso.min ? ` Este paso tiene un reloj de ${paso.min} minutos: dile que puede tocar Iniciar.` : "";
  return `Paso ${n + 1} de ${receta.pasos.length}: ${paso.texto}${reloj}`;
}

export function AgenteVoz() {
  const [listo, setListo] = useState(false);
  // Aviso en pantalla cada vez que Gustove usa una herramienta (así se ve que funciona)
  const [aviso, setAviso] = useState<{ texto: string; error: boolean } | null>(null);
  const avisar = useRef<(texto: string, error?: boolean) => void>(() => {});
  useEffect(() => {
    let reloj: ReturnType<typeof setTimeout> | undefined;
    avisar.current = (texto, error = false) => {
      setAviso({ texto, error });
      clearTimeout(reloj);
      reloj = setTimeout(() => setAviso(null), error ? 9000 : 3500);
    };
    return () => clearTimeout(reloj);
  }, []);
  const router = useRouter();
  const routerRef = useRef(router);
  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  useEffect(() => {
    import("@elevenlabs/convai-widget-embed").then(() => setListo(true));
  }, []);

  // Herramientas que el asistente puede usar mientras habla (client tools de ElevenLabs)
  useEffect(() => {
    // Manda la orden; si la pantalla de recetas no está abierta, va hasta allá sin recargar.
    function mandar(orden: Orden) {
      if (!enviarOrden(orden)) routerRef.current.push("/food-list");
    }

    const herramientas = {
      poner_ingredientes: async (parametros: Parametros) => {
        contar("asistente_accion", { accion: "poner_ingredientes" });
        // Una IA entiende lo que dijo (o la búsqueda de siempre si falla)
        const { tengo: encontrados, noTenemos } = await entender(leer(parametros, "ingredientes"));
        const faltan = noTenemos.length ? `Todavía no tenemos recetas con ${juntar(noTenemos)}. ` : "";
        if (encontrados.length === 0) {
          return `${faltan}No encontré esos ingredientes en el recetario de SolvEat. Pídele que diga otros, por ejemplo pollo, arroz, huevo, tomate o cebolla.`;
        }
        mandar({ tipo: "ingredientes", lista: encontrados, noTenemos });
        const resultados = buscarRecetas(encontrados);
        if (resultados.length === 0) {
          return `${faltan}Puse en pantalla: ${lista(encontrados)}. Pero no hay recetas con esos ingredientes. Pídele que agregue otro ingrediente común.`;
        }
        const opciones = resultados
          .map(
            (r, i) =>
              `${i + 1}. ${r.receta.nombre} (${r.receta.pais.replace(/^\S+\s+/, "")}, ${r.receta.tiempoMin} minutos). Tiene: ${lista(r.tengo)}. Le falta: ${lista(r.falta)}.`,
          )
          .join(" ");
        const aviso = noTenemos.length
          ? `Primero dile: "Todavía no tenemos recetas con ${juntar(noTenemos)}, pero con lo demás puedes hacer esto". `
          : "";
        return `${aviso}Puse en pantalla los ingredientes (${lista(encontrados)}) y ahora se ven estas recetas: ${opciones} Dile las opciones y pregúntale cuál quiere.`;
      },

      abrir_receta: async (parametros: Parametros) => {
        contar("asistente_accion", { accion: "abrir_receta" });
        const r = recetaPorNombre(leer(parametros, "receta"));
        if (!r) {
          return "No encontré esa receta en el recetario de SolvEat. Pídele que repita el nombre o que escoja una de las opciones.";
        }
        mandar({ tipo: "receta", id: r.id });
        enPantalla.recetaId = r.id;
        const ingredientes = r.ingredientes.map((i) => i.detalle).join("; ");
        return `Abrí en pantalla la receta ${r.nombre} (${r.tiempoMin} minutos, ${r.porciones} porciones, ${r.pasos.length} pasos). Ingredientes: ${ingredientes}. Díselos y pregúntale si los tiene listos para empezar a cocinar.`;
      },

      empezar_a_cocinar: async () => {
        contar("asistente_accion", { accion: "empezar_a_cocinar" });
        const r = recetas.find((x) => x.id === enPantalla.recetaId);
        if (!r) {
          return "No hay ninguna receta abierta. Primero pregúntale qué receta quiere y usa abrir_receta.";
        }
        enviarOrden({ tipo: "cocinar" });
        enPantalla.cocinando = true;
        enPantalla.paso = 0;
        enPantalla.terminado = false;
        return `Abrí el modo cocina de ${r.nombre}. ${decirPaso(r, 0)} Cuando diga "listo", usa siguiente_paso.`;
      },

      siguiente_paso: async () => {
        contar("asistente_accion", { accion: "siguiente_paso" });
        const r = recetas.find((x) => x.id === enPantalla.recetaId);
        if (!r || !enPantalla.cocinando) {
          return "El modo cocina no está abierto. Si ya escogió una receta, usa empezar_a_cocinar.";
        }
        if (enPantalla.terminado) {
          return `Ya terminó ${r.nombre}. Felicítala y deséale buen provecho.`;
        }
        const n = enPantalla.paso + 1;
        enviarOrden({ tipo: "siguiente" });
        if (n >= r.pasos.length) {
          enPantalla.terminado = true;
          return `Ese era el último paso: en pantalla sale "¡Buen provecho!". Felicítala y dale este consejo del chef: ${r.consejos[0] ?? "sírvelo calientico"}.`;
        }
        enPantalla.paso = n;
        return decirPaso(r, n);
      },
    };

    const QUE_HACE: Record<string, string> = {
      poner_ingredientes: `${NOMBRE} está buscando recetas con tus ingredientes…`,
      abrir_receta: `${NOMBRE} está abriendo la receta…`,
      empezar_a_cocinar: `${NOMBRE} abre el modo cocina…`,
      siguiente_paso: `${NOMBRE} pasa al siguiente paso…`,
    };

    // Cada herramienta avisa con calma si algo falla, en vez de romper la conversación
    type Herramienta = (parametros: Parametros) => Promise<string>;
    const seguras: Record<string, Herramienta> = {};
    for (const [nombre, hacer] of Object.entries(herramientas) as [string, Herramienta][]) {
      seguras[clave(nombre)] = async (parametros) => {
        console.info(`[SolvEat] ${NOMBRE} usa ${nombre}`, parametros);
        avisar.current(QUE_HACE[nombre] ?? `${NOMBRE} está trabajando…`);
        try {
          return await hacer(parametros ?? {});
        } catch (error) {
          console.error(`[SolvEat] Falló la herramienta ${nombre}:`, error);
          avisar.current(`${NOMBRE} tuvo un problema con "${nombre}". Intenta otra vez.`, true);
          return "Hubo un problema en la página. Pídele que lo intente otra vez o que lo haga tocando la pantalla.";
        }
      };
    }
    // El widget busca la herramienta por su nombre exacto: aceptamos cualquier forma de escribirlo
    const buscar = (nombre: string | symbol) => (typeof nombre === "string" ? seguras[clave(nombre)] : undefined);
    const caja = new Proxy(seguras, {
      get: (_, nombre) => buscar(nombre),
      has: (_, nombre) => !!buscar(nombre),
      getOwnPropertyDescriptor: (_, nombre) => {
        const valor = buscar(nombre);
        return valor ? { value: valor, writable: true, enumerable: true, configurable: true } : undefined;
      },
    });

    function alLlamar(evento: Event) {
      const detalle = (evento as CustomEvent<{ config: Record<string, unknown> }>).detail;
      if (!detalle?.config) return;
      detalle.config.clientTools = caja;
      // Si ElevenLabs pide una herramienta que la página no conoce, se ve en pantalla cuál fue
      const antes = detalle.config.onUnhandledClientToolCall as ((llamada: unknown) => void) | undefined;
      detalle.config.onUnhandledClientToolCall = (llamada: { tool_name?: string }) => {
        console.warn("[SolvEat] Herramienta desconocida:", llamada);
        avisar.current(`${NOMBRE} pidió "${llamada?.tool_name ?? "?"}", pero la página no la conoce. Revisa ese nombre en ElevenLabs.`, true);
        antes?.(llamada);
      };
    }
    document.addEventListener("elevenlabs-convai:call", alLlamar);
    return () => document.removeEventListener("elevenlabs-convai:call", alLlamar);
  }, []);

  if (!listo || !AGENTE) return null;
  const widget = createElement("elevenlabs-convai", {
    "agent-id": AGENTE,
    language: "es",
    // En el celular se abre como ventanita (no pantalla completa) para no perder la página
    "mobile-fullscreen": "false",
    "avatar-orb-color-1": producto.colores.principal,
    "avatar-orb-color-2": producto.colores.secundario,
  });
  return (
    <>
      {widget}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-4 z-[60] flex justify-center px-4">
        {aviso && (
          <span
            className="pop flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-xl"
            style={{ background: aviso.error ? "#1C1917" : producto.colores.secundario }}
          >
            <Icono nombre={aviso.error ? "cerrar" : "gorro"} className="h-4 w-4 shrink-0" />
            {aviso.texto}
          </span>
        )}
      </div>
    </>
  );
}
