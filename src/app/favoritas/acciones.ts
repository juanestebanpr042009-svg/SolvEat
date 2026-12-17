"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { revalidatePath } from "next/cache";
import { despensa } from "@/lib/supabase";
import { idsFavoritas, idsValidos } from "@/lib/lecturas";
import { esPro, LIMITE_FAVORITAS_GRATIS } from "@/lib/planes";


export type EstadoFavoritas =
  | { tipo: "sin-cuenta" }
  | { tipo: "ok"; ids: string[] }
  | { tipo: "limite"; mensaje: string }
  | { tipo: "error"; mensaje: string };

// Las favoritas de quien entró (solo las suyas).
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

  // Plan Gratis: máximo 2 favoritas (las que ya tenía no se borran)
  if (guardar && !(await esPro(user))) {
    try {
      const actuales = await idsFavoritas(user.id);
      if (!actuales.includes(recetaId) && actuales.length >= LIMITE_FAVORITAS_GRATIS) {
        return {
          tipo: "limite",
          mensaje: `Con el Plan Gratis puedes guardar ${LIMITE_FAVORITAS_GRATIS} favoritas. Pásate al Pro para tener infinitas.`,
        };
      }
    } catch {
      return { tipo: "error", mensaje: "No pudimos conectar con la despensa 😅" };
    }
  }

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
