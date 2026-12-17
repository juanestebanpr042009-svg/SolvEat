// Recetario compartido: lo usan la pantalla de recetas y el asistente de voz,
// así los dos encuentran exactamente las mismas recetas.
import { recetas, type Receta } from "@/content/ejemplo";

// "Limón" y "limon" cuentan igual
export const normalizar = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

export const todosLosIngredientes = Array.from(
  new Set(recetas.flatMap((r) => r.ingredientes.map((i) => i.nombre))),
).sort((a, b) => a.localeCompare(b, "es"));

// Busca en lo que dijo la persona los ingredientes del recetario.
// Acepta plurales ("tomates", "limones") y nombres de dos palabras ("carne molida").
export function ingredientesEnTexto(texto: string): string[] {
  let dicho = ` ${normalizar(texto).replace(/[^a-z0-9ñ ]+/g, " ")} `;
  const encontrados: { ing: string; pos: number }[] = [];
  const porLargo = [...todosLosIngredientes].sort((a, b) => b.length - a.length);
  for (const ing of porLargo) {
    const base = normalizar(ing).replace(/[.*+?^${}()|[\]\\]/g, "");
    const patron = new RegExp(`\\s${base.split(" ").map((p) => `${p}(?:es|s)?`).join("\\s+")}\\s`);
    const pos = dicho.search(patron);
    if (pos >= 0) {
      encontrados.push({ ing, pos });
      // Se tapa con espacios (mismo largo) para no contar dos veces y no mover las posiciones
      dicho = dicho.replace(patron, (m) => " ".repeat(m.length));
    }
  }
  // Palabras sueltas como "carne" o "crema": cuentan todas sus versiones
  // ("carne de res", "carne molida"…) si la persona no dijo cuál.
  const yaEsta = new Set(encontrados.map((e) => normalizar(e.ing).split(" ")[0]));
  const porPrimeraPalabra = new Map<string, string[]>();
  for (const ing of todosLosIngredientes) {
    const partes = normalizar(ing).split(" ");
    if (partes.length > 1 && partes[0].length > 3) {
      porPrimeraPalabra.set(partes[0], [...(porPrimeraPalabra.get(partes[0]) ?? []), ing]);
    }
  }
  for (const [palabra, variantes] of porPrimeraPalabra) {
    if (yaEsta.has(palabra) || variantes.length > 3) continue;
    const pos = dicho.search(new RegExp(`\\s${palabra.replace(/[.*+?^${}()|[\]\\]/g, "")}(?:es|s)?\\s`));
    if (pos >= 0) variantes.forEach((ing, i) => encontrados.push({ ing, pos: pos + i / 10 }));
  }
  return encontrados.sort((a, b) => a.pos - b.pos).map((e) => e.ing);
}

export type Resultado = { receta: Receta; tengo: string[]; falta: string[] };

// Filtros de tiempo para los resultados
export const FILTROS = [
  { id: "todas", icono: "rayo" as const, nombre: "Todas", cabe: () => true },
  { id: "20", icono: "reloj" as const, nombre: "Hasta 20 min", cabe: (r: Receta) => r.tiempoMin <= 20 },
  { id: "40", icono: "sarten" as const, nombre: "Hasta 40 min", cabe: (r: Receta) => r.tiempoMin <= 40 },
  { id: "60", icono: "reloj" as const, nombre: "Hasta 1 hora", cabe: (r: Receta) => r.tiempoMin <= 60 },
  { id: "especiales", icono: "estrella" as const, nombre: "Especiales (+1 hora)", cabe: (r: Receta) => r.tiempoMin > 60 },
] as const;
export type FiltroTiempo = (typeof FILTROS)[number]["id"];

export function buscarRecetas(lista: string[], filtro: FiltroTiempo = "todas"): Resultado[] {
  const mios = new Set(lista.map(normalizar));
  const cabe = FILTROS.find((f) => f.id === filtro)!.cabe;
  return recetas
    .filter((receta) => cabe(receta))
    .map((receta) => {
      const nombres = receta.ingredientes.map((i) => i.nombre);
      const tengo = nombres.filter((n) => mios.has(normalizar(n)));
      const falta = nombres.filter((n) => !mios.has(normalizar(n)));
      return { receta, tengo, falta };
    })
    .filter((r) => r.tengo.length > 0)
    .sort((a, b) => b.tengo.length - a.tengo.length || a.falta.length - b.falta.length)
    .slice(0, 3);
}

// Busca una receta por su nombre, sin importar tildes ni mayúsculas
export function recetaPorNombre(nombre: string): Receta | undefined {
  const buscado = normalizar(nombre).replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ").trim();
  if (!buscado) return undefined;
  const limpio = (r: Receta) => normalizar(r.nombre).replace(/[^a-z0-9ñ ]+/g, " ").replace(/\s+/g, " ").trim();
  return (
    recetas.find((r) => limpio(r) === buscado) ??
    recetas.filter((r) => limpio(r).includes(buscado)).sort((a, b) => a.nombre.length - b.nombre.length)[0] ??
    recetas.find((r) => buscado.includes(limpio(r))) ??
    recetas
      .map((r) => ({ r, n: buscado.split(" ").filter((p) => p.length > 2 && limpio(r).split(" ").includes(p)).length }))
      .filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n)[0]?.r
  );
}
