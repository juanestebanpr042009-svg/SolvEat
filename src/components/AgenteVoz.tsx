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
type Anotado = { nombre: string; tengo: boolean };

// Textos del botón de Gustove, en español y con su nombre
const TEXTOS = {
  main_label: "¿Cocinamos juntos?",
  start_call: `Llamar a ${NOMBRE}`,
  new_call: `Llamar a ${NOMBRE}`,
  resume_call: `Volver con ${NOMBRE}`,
  end_call: "Colgar",
  start_chat: `Escribirle a ${NOMBRE}`,
  end_chat: "Terminar",
  send_message: "Enviar",
  listening_status: `${NOMBRE} te escucha…`,
  speaking_status: `${NOMBRE} está hablando…`,
  connecting_status: `Llamando a ${NOMBRE}…`,
  reconnecting_status: "Reconectando…",
  thinking_status: `${NOMBRE} está pensando…`,
  chatting_status: `Hablando con ${NOMBRE}`,
  muted_status: "Micrófono apagado",
  mute_microphone: "Silenciar micrófono",
  expand: "Abrir",
  collapse: "Cerrar",
};

// El botón en el naranja de SolvEat con letra blanca
const COLORES_BOTON = {
  "--el-accent": producto.colores.principal,
  "--el-accent-hover": "#E66E00",
  "--el-accent-active": "#CC6200",
  "--el-accent-border": "#CC6200",
  "--el-accent-subtle": "#FFF1E3",
  "--el-accent-primary": "#FFFFFF",
} as React.CSSProperties;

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
  const reloj = paso.min
    ? ` Este paso tiene un reloj de ${paso.min} minutos: léele el paso, usa iniciar_reloj y dile "Listo, puse el reloj de ${paso.min} minutos".`
    : "";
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
  // Pestañita "Tu nevera": lo que vas diciendo aparece aquí mientras hablas con Gustove
  const [nevera, setNevera] = useState<Anotado[]>([]);
  const [panel, setPanel] = useState<"cerrado" | "abierto" | "saliendo">("cerrado");
  const neveraRef = useRef<Anotado[]>([]);
  const cerrarPanel = useRef(() => {});
  useEffect(() => {
    neveraRef.current = nevera;
  }, [nevera]);
  useEffect(() => {
    let espera: ReturnType<typeof setTimeout> | undefined;
    cerrarPanel.current = () => {
      setPanel((p) => (p === "cerrado" ? p : "saliendo"));
      clearTimeout(espera);
      espera = setTimeout(() => {
        setPanel("cerrado");
        setNevera([]);
      }, 350);
    };
    return () => clearTimeout(espera);
  }, []);
  const verRecetasRef = useRef(() => {});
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

    // Con lo que hay en la pestañita "Tu nevera" (si Gustove no mandó la lista)
    const deLaNevera = () => neveraRef.current.map((a) => a.nombre).join(", ");

    const herramientas = {
      anotar_ingrediente: async (parametros: Parametros) => {
        contar("asistente_accion", { accion: "anotar_ingrediente" });
        const dicho = leer(parametros, "ingrediente").trim();
        if (!dicho) return "No me llegó el ingrediente. Pídele que lo repita.";
        const { tengo, noTenemos } = await entender(dicho);
        const nuevos: Anotado[] = [
          ...tengo.map((nombre) => ({ nombre, tengo: true })),
          ...noTenemos.map((nombre) => ({ nombre, tengo: false })),
        ];
        if (nuevos.length === 0) nuevos.push({ nombre: dicho.toLowerCase(), tengo: false });
        setNevera((antes) => [...antes, ...nuevos.filter((n) => !antes.some((a) => a.nombre === n.nombre))]);
        setPanel("abierto");
        const si = nuevos.filter((n) => n.tengo).map((n) => n.nombre);
        const no = nuevos.filter((n) => !n.tengo).map((n) => n.nombre);
        const partes = [
          si.length ? `Anoté ${juntar(si)} en la lista de la pantalla.` : "",
          no.length ? `Todavía no tenemos recetas con ${juntar(no)} (quedó en gris).` : "",
        ]
          .filter(Boolean)
          .join(" ");
        return `${partes} Pregúntale qué más tiene. Cuando diga que ya, que eso es todo o "listo", usa poner_ingredientes.`;
      },

      poner_ingredientes: async (parametros: Parametros) => {
        contar("asistente_accion", { accion: "poner_ingredientes" });
        // Una IA entiende lo que dijo (o la búsqueda de siempre si falla)
        const texto = [leer(parametros, "ingredientes"), deLaNevera()].filter((t) => t.trim()).join(", ");
        cerrarPanel.current();
        const { tengo: encontrados, noTenemos } = await entender(texto);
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

      iniciar_reloj: async () => {
        contar("asistente_accion", { accion: "iniciar_reloj" });
        if (!enPantalla.cocinando || enPantalla.terminado) return "El modo cocina no está abierto, así que no hay reloj.";
        const reloj = enPantalla.reloj;
        if (!reloj) return "Este paso no tiene reloj: es rápido. Dile que cuando termine diga listo.";
        enviarOrden({ tipo: "reloj", accion: "iniciar" });
        const min = Math.ceil(reloj.restanteMs / 60000) || reloj.minutos;
        return `Listo, el reloj está corriendo (${min} minutos). Dile "Listo, puse el reloj de ${min} minutos". Cuando se acabe, la página suena y dice "¡Tiempo!".`;
      },

      pausar_reloj: async () => {
        contar("asistente_accion", { accion: "pausar_reloj" });
        if (!enPantalla.reloj) return "No hay ningún reloj en pantalla ahora.";
        enviarOrden({ tipo: "reloj", accion: "pausar" });
        const quedan = Math.ceil(enPantalla.reloj.restanteMs / 1000);
        return `Pausé el reloj. Quedan ${Math.floor(quedan / 60)} minutos y ${quedan % 60} segundos. Cuando diga "sigue", usa iniciar_reloj.`;
      },

      reiniciar_reloj: async () => {
        contar("asistente_accion", { accion: "reiniciar_reloj" });
        if (!enPantalla.reloj) return "No hay ningún reloj en pantalla ahora.";
        enviarOrden({ tipo: "reloj", accion: "reiniciar" });
        return `Volví a empezar el reloj de ${enPantalla.reloj.minutos} minutos desde el principio y ya está corriendo.`;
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
      anotar_ingrediente: `${NOMBRE} lo anota en tu nevera…`,
      iniciar_reloj: `${NOMBRE} pone el reloj…`,
      pausar_reloj: `${NOMBRE} pausa el reloj…`,
      reiniciar_reloj: `${NOMBRE} vuelve a empezar el reloj…`,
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
    // El botón "Ver recetas" de la pestañita hace lo mismo que Gustove
    verRecetasRef.current = () => {
      void seguras[clave("poner_ingredientes")]({});
    };
    document.addEventListener("elevenlabs-convai:call", alLlamar);
    return () => document.removeEventListener("elevenlabs-convai:call", alLlamar);
  }, []);

  if (!listo || !AGENTE) return null;
  const widget = createElement("elevenlabs-convai", {
    "agent-id": AGENTE,
    language: "es",
    // En el celular se abre como ventanita (no pantalla completa) para no perder la página
    "mobile-fullscreen": "false",
    "avatar-image-url": `${window.location.origin}/gustove.svg`,
    "text-contents": JSON.stringify(TEXTOS),
    style: COLORES_BOTON,
  });
  return (
    <>
      {widget}
      {panel !== "cerrado" && (
        <aside
          aria-label="Tu nevera"
          className={`${panel === "saliendo" ? "salir" : "pop"} fixed inset-x-4 top-20 z-[55] max-h-[50vh] overflow-y-auto rounded-3xl border border-black/5 bg-white p-4 shadow-2xl sm:left-auto sm:right-6 sm:w-80`}
        >
          <div className="flex items-center gap-2">
            <img src="/gustove.svg" alt="" className="h-9 w-9" />
            <h2 className="flex-1 font-serif text-lg font-semibold">Tu nevera</h2>
            <button
              type="button"
              onClick={() => cerrarPanel.current()}
              aria-label="Cerrar la lista"
              className="grid h-8 w-8 place-items-center rounded-full bg-black/5 hover:bg-black/10"
            >
              <Icono nombre="cerrar" className="h-4 w-4" />
            </button>
          </div>
          <ul className="mt-3 flex flex-col gap-2">
            {nevera.map((a) => (
              <li
                key={a.nombre}
                className={`pop flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold ${
                  a.tengo ? "bg-[#E8F6EE] text-[#1F7A45]" : "bg-black/5 text-black/45"
                }`}
              >
                <Icono nombre={a.tengo ? "check-lleno" : "vacio"} className="h-5 w-5 shrink-0" />
                <span className="flex-1 capitalize">{a.nombre}</span>
                {!a.tengo && <span className="text-xs font-normal">no lo tenemos</span>}
              </li>
            ))}
          </ul>
          {nevera.some((a) => a.tengo) && (
            <button
              type="button"
              onClick={() => verRecetasRef.current()}
              className="mt-3 w-full rounded-full py-2.5 text-sm font-bold text-white"
              style={{ background: producto.colores.principal }}
            >
              Ver recetas
            </button>
          )}
        </aside>
      )}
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
