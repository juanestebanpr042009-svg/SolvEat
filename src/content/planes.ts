// Planes de SolvEat. Por ahora son solo visuales: nadie paga nada.
// Para agregar algo nuevo a un plan, agrega una línea en su lista "incluye".

export const planes = {
  gratis: {
    nombre: "Plan Gratis",
    icono: "🌱",
    precio: "$0",
    incluye: ["🔍 Food List: escoge una receta", "👨‍🍳 Paso a paso con modo cocina", "❤️ Hasta 2 favoritas"],
  },
  pro: {
    nombre: "Plan Pro",
    icono: "✨",
    incluye: [
      "Todo lo del Plan Gratis",
      "📅 Menú de la semana",
      "🛒 Lista de mercado",
      "❤️ Favoritas infinitas",
      "🧊 Mi nevera",
    ],
    precios: {
      mensual: { nombre: "Mensual", valor: "$9.900", periodo: "COP / mes", etiqueta: "" },
      anual: { nombre: "Anual", valor: "$79.900", periodo: "COP / año", etiqueta: "Ahorras 2 meses" },
    },
    diasDePrueba: 6,
  },
};
