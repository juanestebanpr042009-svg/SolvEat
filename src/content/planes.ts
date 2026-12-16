// Planes de SolvEat. Por ahora son solo visuales: nadie paga nada.
// Para agregar algo nuevo a un plan, agrega una línea en su lista.

export type Beneficio = { icono: string; titulo: string; texto: string };

export const planes = {
  gratis: {
    nombre: "Plan Gratis",
    icono: "🌱",
    incluye: [
      { icono: "🔍", titulo: "Food List", texto: "Recetas con lo que tienes en la nevera." },
      { icono: "❤️", titulo: "Favoritas", texto: "Guarda las recetas que más te gustan." },
      { icono: "📅", titulo: "Menú de la semana", texto: "Planea almuerzos y cenas con tu lista de mercado." },
    ] as Beneficio[],
  },
  pro: {
    nombre: "Plan Pro",
    icono: "✨",
    muyPronto: [
      { icono: "🧊", titulo: "Mi nevera", texto: "Deja guardado lo que tienes y te avisamos qué se va a dañar." },
      { icono: "🤖", titulo: "Recetas infinitas con IA", texto: "Si no hay receta con tus ingredientes, la IA te inventa una." },
      { icono: "📸", titulo: "Fotos con IA", texto: "Cada receta nueva con su foto, hecha por IA." },
    ] as Beneficio[],
  },
};
