import "server-only";
import { recetas } from "@/content/ejemplo";
import { despensa } from "@/lib/supabase";
import type { Menu } from "@/app/mi-semana/semana";

// Lecturas de Supabase que solo corren en el servidor.
// No están en un archivo "use server", así que el navegador no las puede llamar
// con el user_id de otra persona: siempre se usan con el usuario que inició sesión.

export const idsValidos = new Set(recetas.map((r) => r.id));

// Las favoritas de una persona, de la más nueva a la más vieja.
export async function idsFavoritas(userId: string): Promise<string[]> {
  const db = despensa();
  if (!db) throw new Error("Falta configurar Supabase.");
  const { data, error } = await db
    .from("favoritas")
    .select("receta_id")
    .eq("user_id", userId)
    .order("creado_en", { ascending: false });
  if (error) throw new Error(error.message);
  return data.map((f) => f.receta_id as string).filter((id) => idsValidos.has(id));
}

// El menú de la semana de una persona.
export async function leerMenu(userId: string): Promise<Menu> {
  const db = despensa();
  if (!db) throw new Error("Falta configurar Supabase.");
  const { data, error } = await db.from("menu_semana").select("dia, comida, receta_id").eq("user_id", userId);
  if (error) throw new Error(error.message);
  const menu: Menu = {};
  for (const fila of data) {
    if (idsValidos.has(fila.receta_id)) menu[`${fila.dia}-${fila.comida}`] = fila.receta_id;
  }
  return menu;
}
