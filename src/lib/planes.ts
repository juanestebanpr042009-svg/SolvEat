import "server-only";
import { despensa } from "@/lib/supabase";

// Plan de cada persona. Solo corre en el servidor: nadie puede hacerse Pro desde el navegador.
// La cuenta administradora (correo en la variable ADMIN_EMAIL) es Pro siempre.

export type MiPlan = { plan: "gratis" | "pro"; pruebaHasta: string | null; admin: boolean };

export const LIMITE_FAVORITAS_GRATIS = 2;
export const DIAS_DE_PRUEBA = 6;

type Persona = { id: string; email: string };

export function esAdmin(user: Persona | null | undefined): boolean {
  const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  return !!admin && !!user?.email && user.email.trim().toLowerCase() === admin;
}

export async function leerPlan(user: Persona): Promise<MiPlan> {
  if (esAdmin(user)) return { plan: "pro", pruebaHasta: null, admin: true };
  const db = despensa();
  if (!db) throw new Error("Falta configurar Supabase.");
  const { data, error } = await db.from("planes").select("plan, prueba_hasta").eq("user_id", user.id).maybeSingle();
  if (error) throw new Error(error.message);
  if (data?.plan === "pro") return { plan: "pro", pruebaHasta: data.prueba_hasta, admin: false };
  return { plan: "gratis", pruebaHasta: null, admin: false };
}

// Si no se puede leer el plan, se trata como Gratis (lo más seguro).
export async function esPro(user: Persona): Promise<boolean> {
  try {
    return (await leerPlan(user)).plan === "pro";
  } catch {
    return false;
  }
}
