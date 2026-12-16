"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { recetas } from "@/content/ejemplo";
import { despensa } from "@/lib/supabase";
import { DIAS, COMIDAS, type Menu } from "./semana";

const idsValidos = new Set(recetas.map((r) => r.id));

// El menú de quien entró (solo el suyo: siempre filtramos por su user_id).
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

// Pone (o quita, si recetaId es null) la receta de un día y una comida.
export async function ponerComida(
  dia: string,
  comida: string,
  recetaId: string | null,
): Promise<{ ok: true; menu: Menu } | { ok: false; mensaje: string }> {
  const { user } = await withAuth();
  if (!user) return { ok: false, mensaje: "Entra con tu cuenta para guardar tu menú." };
  if (!DIAS.some((d) => d.id === dia) || !COMIDAS.some((c) => c.id === comida)) {
    return { ok: false, mensaje: "Ese día o comida no existe." };
  }
  if (recetaId && !idsValidos.has(recetaId)) return { ok: false, mensaje: "Esa receta no existe." };

  const db = despensa();
  if (!db) return { ok: false, mensaje: "Falta configurar Supabase." };

  const { error } = recetaId
    ? await db
        .from("menu_semana")
        .upsert(
          { user_id: user.id, dia, comida, receta_id: recetaId, actualizado_en: new Date().toISOString() },
          { onConflict: "user_id,dia,comida" },
        )
    : await db.from("menu_semana").delete().eq("user_id", user.id).eq("dia", dia).eq("comida", comida);

  if (error) {
    console.error("Supabase menu_semana:", error.code, error.message);
    return { ok: false, mensaje: "No se pudo guardar 😅 Intenta otra vez." };
  }
  return { ok: true, menu: await leerMenu(user.id) };
}
