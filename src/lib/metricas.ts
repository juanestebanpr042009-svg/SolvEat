import posthog from "posthog-js";

// Eventos propios de SolvEat (ver FICHA.md: entradas, búsquedas y recetas más abiertas).
type Eventos = {
  recetas_buscadas: { cantidad_ingredientes: number; ingredientes: string[]; resultados: number };
  receta_abierta: { receta_id: string; receta: string; desde: "resultados" | "enlace" | "asistente" };
  modo_cocina_iniciado: { receta_id: string; receta: string };
  receta_terminada: { receta_id: string; receta: string };
  favorita_guardada: { receta_id: string };
  video_abierto: { receta_id: string; receta: string };
  filtro_tiempo: { filtro: string };
  asistente_accion: { accion: string };
  ingredientes_entendidos: { con_ia: boolean; cantidad: number; no_tenemos: number };
  plan_pro_activado: { dias_prueba: number; periodo: string };
  plan_pro_cancelado: Record<string, never>;
  video_portada_play: Record<string, never>;
};

// Anota un evento en PostHog. Nunca manda datos personales.
export function contar<E extends keyof Eventos>(evento: E, datos: Eventos[E]) {
  try {
    if (posthog.__loaded) posthog.capture(evento, datos);
  } catch {
    // Si falla, no pasa nada: la app sigue igual.
  }
}
