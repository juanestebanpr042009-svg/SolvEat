"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { revalidatePath } from "next/cache";
import { despensa } from "@/lib/supabase";
import { DIAS_DE_PRUEBA, esAdmin } from "@/lib/planes";

type Respuesta = { ok: true; pruebaHasta: string | null } | { ok: false; mensaje: string };

// Activa el Plan Pro en modo prueba.
// Ojo: aquí NO llegan los datos de la tarjeta. Se revisan en el navegador y se olvidan.
export async function activarPro(): Promise<Respuesta> {
  const { user } = await withAuth();
  if (!user) return { ok: false, mensaje: "Entra con tu cuenta para activar el Plan Pro." };
  if (esAdmin(user)) return { ok: true, pruebaHasta: null };
  const db = despensa();
  if (!db) return { ok: false, mensaje: "Falta configurar Supabase." };

  const pruebaHasta = new Date(Date.now() + DIAS_DE_PRUEBA * 24 * 60 * 60 * 1000).toISOString();
  const { error } = await db
    .from("planes")
    .upsert({ user_id: user.id, plan: "pro", prueba_hasta: pruebaHasta, creado: new Date().toISOString() }, { onConflict: "user_id" });
  if (error) {
    console.error("Supabase planes:", error.code, error.message);
    return { ok: false, mensaje: "No pudimos activar tu plan 😅 Intenta otra vez." };
  }
  revalidatePath("/mi-cuenta");
  return { ok: true, pruebaHasta };
}

export async function cancelarPro(): Promise<Respuesta> {
  const { user } = await withAuth();
  if (!user) return { ok: false, mensaje: "Entra con tu cuenta." };
  if (esAdmin(user)) return { ok: false, mensaje: "La cuenta administradora es Pro siempre." };
  const db = despensa();
  if (!db) return { ok: false, mensaje: "Falta configurar Supabase." };
  const { error } = await db.from("planes").delete().eq("user_id", user.id);
  if (error) {
    console.error("Supabase planes:", error.code, error.message);
    return { ok: false, mensaje: "No pudimos cancelar tu plan 😅 Intenta otra vez." };
  }
  revalidatePath("/mi-cuenta");
  return { ok: true, pruebaHasta: null };
}
