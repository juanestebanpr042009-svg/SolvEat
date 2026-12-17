import { ingredientesEnTexto } from "@/lib/recetario";
import { contar } from "@/lib/metricas";

export type Entendido = { tengo: string[]; noTenemos: string[]; conIa: boolean };

// Pregunta a /api/entender. Si algo falla, usa la búsqueda de siempre aquí mismo.
export async function entender(texto: string): Promise<Entendido> {
  let resultado: Entendido;
  try {
    const res = await fetch("/api/entender", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texto }),
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const json = (await res.json()) as Partial<Entendido>;
    resultado = {
      tengo: Array.isArray(json.tengo) ? json.tengo : [],
      noTenemos: Array.isArray(json.noTenemos) ? json.noTenemos : [],
      conIa: !!json.conIa,
    };
  } catch {
    resultado = { tengo: ingredientesEnTexto(texto), noTenemos: [], conIa: false };
  }
  // Sin el texto que dijo la persona: solo números
  contar("ingredientes_entendidos", {
    con_ia: resultado.conIa,
    cantidad: resultado.tengo.length,
    no_tenemos: resultado.noTenemos.length,
  });
  return resultado;
}

// "pulpo", "pulpo y calamar", "pulpo, calamar y langosta"
export const juntar = (cosas: string[]) =>
  cosas.length <= 1 ? (cosas[0] ?? "") : `${cosas.slice(0, -1).join(", ")} y ${cosas[cosas.length - 1]}`;
