import { recetas, type Receta } from "@/content/ejemplo";

export const DIAS = [
  { id: "lunes", nombre: "Lunes" },
  { id: "martes", nombre: "Martes" },
  { id: "miercoles", nombre: "Miércoles" },
  { id: "jueves", nombre: "Jueves" },
  { id: "viernes", nombre: "Viernes" },
  { id: "sabado", nombre: "Sábado" },
  { id: "domingo", nombre: "Domingo" },
] as const;

export const COMIDAS = [
  { id: "almuerzo", nombre: "Almuerzo", icono: "sol" as const },
  { id: "cena", nombre: "Cena", icono: "luna" as const },
] as const;

// "lunes-almuerzo" → id de la receta
export type Menu = Record<string, string>;

export type LineaCompra = {
  nombre: string; // "pollo"
  partes: { detalle: string; receta: string }[];
};

// Junta los ingredientes de todo el menú: una línea por ingrediente, con sus cantidades.
export function listaDeCompras(menu: Menu): LineaCompra[] {
  const porNombre = new Map<string, LineaCompra>();
  for (const dia of DIAS) {
    for (const comida of COMIDAS) {
      const receta: Receta | undefined = recetas.find((r) => r.id === menu[`${dia.id}-${comida.id}`]);
      if (!receta) continue;
      for (const ing of receta.ingredientes) {
        const linea = porNombre.get(ing.nombre) ?? { nombre: ing.nombre, partes: [] };
        linea.partes.push({ detalle: ing.detalle, receta: receta.nombre });
        porNombre.set(ing.nombre, linea);
      }
    }
  }
  return [...porNombre.values()].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}

export function mayuscula(texto: string) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
