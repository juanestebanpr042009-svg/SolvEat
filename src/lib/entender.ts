import "server-only";
import { ingredientesEnTexto, normalizar, todosLosIngredientes } from "@/lib/recetario";

// Una IA gratis de OpenRouter entiende lo que la persona dijo y lo convierte en
// ingredientes del recetario. Si falla o no hay clave, se usa la búsqueda de siempre.

export type Entendido = { tengo: string[]; noTenemos: string[]; conIa: boolean };

// Modelo gratis por defecto (se puede cambiar con OPENROUTER_MODEL; varios separados por comas)
const MODELO_POR_DEFECTO = "meta-llama/llama-3.3-70b-instruct:free";
const ESPERA_MS = 6000;

const porNombre = new Map(todosLosIngredientes.map((i) => [normalizar(i), i]));

export function sinIa(texto: string): Entendido {
  return { tengo: ingredientesEnTexto(texto), noTenemos: [], conIa: false };
}

// Palabras que no son ingredientes aunque la IA las devuelva
const NO_SON_COMIDA = new Set(["nevera", "congelador", "comida", "cosa", "cosas", "algo", "sobras", "ingrediente", "ingredientes"]);

// "tomaticos" → "tomate", "papitas" → "papa", "cebollas" → "cebolla"
function variantes(palabra: string): string[] {
  const p = normalizar(palabra);
  const base = p.replace(/(?:ic|it|ecit|cit)(?:o|a)s?$/, "");
  const lista = [p, p.replace(/es$/, ""), p.replace(/s$/, "")];
  if (base !== p) lista.push(`${base}o`, `${base}a`, `${base}e`, base);
  return [...new Set(lista)];
}

// Solo se aceptan nombres que de verdad están en el recetario
function alRecetario(nombre: string): string[] {
  for (const v of variantes(nombre)) {
    const exacto = porNombre.get(v);
    if (exacto) return [exacto];
  }
  const encontrados = ingredientesEnTexto(nombre);
  if (encontrados.length) return encontrados;
  const palabras = nombre.split(" ");
  if (palabras.length === 1) return ingredientesEnTexto(variantes(nombre).join(" "));
  return [];
}

function limpiar(cosa: unknown): string[] {
  if (!Array.isArray(cosa)) return [];
  return cosa
    .filter((x): x is string => typeof x === "string")
    .map((x) => x.replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim().toLowerCase())
    .filter((x) => x.length > 1 && x.length <= 40)
    .slice(0, 12);
}

export async function entenderIngredientes(texto: string): Promise<Entendido> {
  const llave = process.env.OPENROUTER_API_KEY;
  const dicho = texto.slice(0, 500).trim();
  if (!dicho) return { tengo: [], noTenemos: [], conIa: false };
  if (!llave) return sinIa(dicho);

  const modelos = (process.env.OPENROUTER_MODEL || MODELO_POR_DEFECTO)
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);

  const instrucciones = `Eres el ayudante de cocina de SolvEat. Una persona dice qué tiene en su nevera, a veces de forma desordenada o con errores de dictado.
Estos son los ÚNICOS ingredientes del recetario: ${todosLosIngredientes.join(", ")}.
Responde SOLO con un JSON así: {"tengo": [...], "no_tenemos": [...]}
- "tengo": ingredientes del recetario que la persona dijo, escritos EXACTAMENTE como en la lista. Entiende sinónimos, diminutivos y plurales: "carne congelada" o "chatas" → "carne de res", "tomaticos" → "tomate", "papitas" → "papa". Si dice solo "carne" y no se sabe cuál, usa "carne de res".
- "no_tenemos": comidas que la persona dijo pero que NO están en la lista (por ejemplo "pulpo"), en singular y en minúscula.
- No incluyas cosas que no son comida ni palabras sueltas como "nevera" o "congelado".`;

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${llave}`,
        "Content-Type": "application/json",
        "X-Title": "SolvEat",
      },
      body: JSON.stringify({
        ...(modelos.length > 1 ? { models: modelos } : { model: modelos[0] }),
        temperature: 0,
        max_tokens: 300,
        messages: [
          { role: "system", content: instrucciones },
          { role: "user", content: dicho },
        ],
      }),
      signal: AbortSignal.timeout(ESPERA_MS),
    });
    if (!res.ok) throw new Error(`OpenRouter respondió ${res.status}`);
    const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const contenido = json.choices?.[0]?.message?.content ?? "";
    const bloque = contenido.match(/\{[\s\S]*\}/)?.[0];
    if (!bloque) throw new Error("La IA no devolvió JSON");
    const datos = JSON.parse(bloque) as { tengo?: unknown; no_tenemos?: unknown };

    const tengo = [...new Set(limpiar(datos.tengo).flatMap(alRecetario))];
    // Lo que la IA puso en "tengo" pero no está en el recetario también cuenta como "no tenemos"
    const raros = limpiar(datos.tengo).filter((x) => alRecetario(x).length === 0);
    const noTenemos = [...new Set([...limpiar(datos.no_tenemos), ...raros])].filter(
      (x) => alRecetario(x).length === 0 && !NO_SON_COMIDA.has(normalizar(x)),
    );
    // Si la IA no encontró nada, se intenta con la búsqueda de siempre
    if (tengo.length === 0 && noTenemos.length === 0) return sinIa(dicho);
    return { tengo, noTenemos: noTenemos.slice(0, 6), conIa: true };
  } catch (error) {
    console.warn("[SolvEat] OpenRouter no respondió, uso la búsqueda de siempre:", error instanceof Error ? error.message : error);
    return sinIa(dicho);
  }
}
