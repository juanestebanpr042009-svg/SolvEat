"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { revalidatePath } from "next/cache";
import { recetas } from "@/content/ejemplo";
import { despensa } from "@/lib/supabase";

const idsValidos = new Set(recetas.map((r) => r.id));

export type EstadoFavoritas =
  | { tipo: "sin-cuenta" }
  | { tipo: "ok"; ids: string[] }
  | { tipo: "error"; mensaje: string };

// Las favoritas de quien entró (solo las suyas: siempre filtramos por su user_id).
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

export async function misFavoritas(): Promise<EstadoFavoritas> {
  const { user } = await withAuth();
  if (!user) return { tipo: "sin-cuenta" };
  try {
    return { tipo: "ok", ids: await idsFavoritas(user.id) };
  } catch {
    return { tipo: "error", mensaje: "No pudimos conectar con la despensa 😅" };
  }
}

export async function cambiarFavorita(recetaId: string, guardar: boolean): Promise<EstadoFavoritas> {
  const { user } = await withAuth();
  if (!user) return { tipo: "sin-cuenta" };
  if (!idsValidos.has(recetaId)) return { tipo: "error", mensaje: "Esa receta no existe." };

  const db = despensa();
  if (!db) return { tipo: "error", mensaje: "Falta configurar Supabase." };

  const { error } = guardar
    ? await db
        .from("favoritas")
        .upsert({ user_id: user.id, receta_id: recetaId }, { onConflict: "user_id,receta_id", ignoreDuplicates: true })
    : await db.from("favoritas").delete().eq("user_id", user.id).eq("receta_id", recetaId);

  if (error) {
    console.error("Supabase favoritas:", error.code, error.message);
    return { tipo: "error", mensaje: "No se pudo guardar 😅 Intenta otra vez." };
  }
  revalidatePath("/mi-cuenta");
  return { tipo: "ok", ids: await idsFavoritas(user.id) };
}
