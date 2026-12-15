// Recetas de EJEMPLO para el Food List.
// Tienen la misma forma que tendrá el recetario en la base de datos (Capa 3),
// así después solo cambiamos de dónde salen.

export type Receta = {
  id: string;
  nombre: string;
  emoji: string; // la "foto" de ejemplo
  tiempoMin: number; // tiempo de preparación en minutos
  especial: boolean; // preparaciones especiales de más de 1 hora
  ingredientes: string[]; // en minúscula y singular
  pasos: string[];
};

export const recetas: Receta[] = [
  {
    id: "arroz-con-huevo",
    nombre: "Arroz con huevo",
    emoji: "🍚",
    tiempoMin: 15,
    especial: false,
    ingredientes: ["arroz", "huevo", "aceite", "sal"],
    pasos: [
      "Calienta el arroz en una sartén con un poquito de aceite.",
      "En otra sartén fríe el huevo con una pizca de sal.",
      "Sirve el arroz y pon el huevo encima.",
    ],
  },
  {
    id: "arepa-con-queso",
    nombre: "Arepa con queso",
    emoji: "🫓",
    tiempoMin: 10,
    especial: false,
    ingredientes: ["arepa", "queso", "mantequilla"],
    pasos: [
      "Pon la arepa en la sartén o en la parrilla a fuego medio.",
      "Voltéala cuando esté doradita por un lado.",
      "Úntale mantequilla y ponle el queso encima para que se derrita.",
    ],
  },
  {
    id: "pasta-con-tomate",
    nombre: "Pasta con tomate",
    emoji: "🍝",
    tiempoMin: 20,
    especial: false,
    ingredientes: ["pasta", "tomate", "cebolla", "ajo", "aceite", "sal"],
    pasos: [
      "Cocina la pasta en agua hirviendo con sal (mira el tiempo en el paquete).",
      "Pica la cebolla, el ajo y el tomate.",
      "Sofríe la cebolla y el ajo en aceite, agrega el tomate y cocina 5 minutos.",
      "Escurre la pasta y mézclala con la salsa.",
    ],
  },
  {
    id: "huevos-pericos",
    nombre: "Huevos pericos",
    emoji: "🍳",
    tiempoMin: 10,
    especial: false,
    ingredientes: ["huevo", "tomate", "cebolla", "aceite", "sal"],
    pasos: [
      "Pica el tomate y la cebolla en cuadritos.",
      "Sofríelos en una sartén con aceite por 3 minutos.",
      "Agrega los huevos y la sal y revuelve hasta que estén cocidos.",
    ],
  },
  {
    id: "pollo-a-la-plancha",
    nombre: "Pollo a la plancha",
    emoji: "🍗",
    tiempoMin: 25,
    especial: false,
    ingredientes: ["pollo", "ajo", "limón", "aceite", "sal"],
    pasos: [
      "Adoba el pollo con ajo machacado, limón y sal. Déjalo 10 minutos.",
      "Calienta una sartén con un poquito de aceite.",
      "Cocina el pollo 6 minutos por cada lado hasta que esté dorado.",
    ],
  },
  {
    id: "sopa-de-verduras",
    nombre: "Sopa de verduras",
    emoji: "🥣",
    tiempoMin: 35,
    especial: false,
    ingredientes: ["papa", "zanahoria", "cebolla", "ajo", "sal"],
    pasos: [
      "Pica la papa, la zanahoria, la cebolla y el ajo.",
      "Ponlos en una olla con agua y sal.",
      "Cocina a fuego medio 25 minutos, hasta que la papa esté blandita.",
    ],
  },
  {
    id: "tostadas-de-aguacate",
    nombre: "Tostadas de aguacate",
    emoji: "🥑",
    tiempoMin: 10,
    especial: false,
    ingredientes: ["pan", "aguacate", "tomate", "limón", "sal"],
    pasos: [
      "Tuesta el pan en una sartén o tostadora.",
      "Aplasta el aguacate con limón y sal.",
      "Úntalo sobre el pan y pon rodajas de tomate encima.",
    ],
  },
  {
    id: "papas-criollas",
    nombre: "Papas criollas",
    emoji: "🥔",
    tiempoMin: 30,
    especial: false,
    ingredientes: ["papa", "mantequilla", "ajo", "sal"],
    pasos: [
      "Lava bien las papas y cocínalas en agua con sal por 20 minutos.",
      "Escúrrelas y pásalas a una sartén con mantequilla y ajo.",
      "Dóralas 5 minutos moviéndolas de vez en cuando.",
    ],
  },
  {
    id: "quesadilla",
    nombre: "Quesadilla",
    emoji: "🌮",
    tiempoMin: 10,
    especial: false,
    ingredientes: ["tortilla", "queso", "jamón"],
    pasos: [
      "Pon queso y jamón sobre la mitad de la tortilla.",
      "Dóblala y ponla en una sartén caliente.",
      "Voltéala cuando esté doradita y el queso se derrita.",
    ],
  },
  {
    id: "calentado",
    nombre: "Calentado",
    emoji: "🍛",
    tiempoMin: 15,
    especial: false,
    ingredientes: ["arroz", "frijol", "huevo", "arepa", "cebolla", "aceite"],
    pasos: [
      "Sofríe la cebolla picada en aceite.",
      "Agrega el arroz y los frijoles y mezcla hasta que estén calientes.",
      "Sirve con un huevo frito y una arepa.",
    ],
  },
];
