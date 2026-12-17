// Planes de SolvEat. Por ahora son solo visuales: nadie paga nada.
// Para agregar algo nuevo a un plan, agrega una línea en su lista "incluye".

import type { NombreIcono } from "@/components/Iconos";

export type ItemPlan = { icono: NombreIcono; texto: string; pronto?: boolean };

export const planes = {
  gratis: {
    nombre: "Plan Gratis",
    icono: "hoja" as const,
    precio: "$0",
    incluye: [
      { icono: "lupa", texto: "Muéstrame lo que tienes en la nevera: escoge una receta" },
      { icono: "gorro", texto: "Paso a paso con modo cocina" },
      { icono: "corazon-lleno", texto: "Hasta 2 favoritas" },
    ] satisfies ItemPlan[],
  },
  pro: {
    nombre: "Plan Pro",
    icono: "destello" as const,
    incluye: [
      { icono: "check", texto: "Todo lo del Plan Gratis" },
      { icono: "calendario", texto: "Menú de la semana" },
      { icono: "carrito", texto: "Lista de mercado" },
      { icono: "corazon-lleno", texto: "Favoritas infinitas" },
      { icono: "nevera", texto: "Nevera guardada: recuerda tus ingredientes", pronto: true },
    ] satisfies ItemPlan[],
    precios: {
      mensual: { nombre: "Mensual", valor: "$9.900", periodo: "COP / mes", etiqueta: "" },
      anual: { nombre: "Anual", valor: "$79.900", periodo: "COP / año", etiqueta: "Ahorras 2 meses" },
    },
    diasDePrueba: 6,
  },
};
