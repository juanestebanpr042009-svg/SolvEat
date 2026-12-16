// Revisión rápida: dice si el servidor encuentra las llaves (nunca muestra su valor).
export async function GET() {
  const url = process.env.SUPABASE_URL ?? "";
  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {}
  return Response.json({
    supabaseUrl: url ? (host.endsWith(".supabase.co") ? "ok" : "formato raro") : "falta",
    supabaseHost: host || null,
    supabaseSecretKey: process.env.SUPABASE_SECRET_KEY ? "ok" : "falta",
    tipoDeLlave: tipo(process.env.SUPABASE_SECRET_KEY ?? ""),
    otrasConSupabase: Object.keys(process.env).filter((k) => k.toUpperCase().includes("SUPABASE")),
  });
}

// Solo dice qué clase de llave es por cómo empieza, nunca su valor.
function tipo(llave: string) {
  const limpia = llave.trim();
  const espacios = limpia.length !== llave.length ? " (tiene espacios de más)" : "";
  if (limpia.startsWith("sb_secret_")) return `secret (${limpia.length} caracteres)${espacios}`;
  if (limpia.startsWith("sb_publishable_")) return `publishable: es la llave equivocada${espacios}`;
  if (limpia.startsWith("eyJ")) return `llave antigua tipo JWT${espacios}`;
  return limpia ? `desconocida${espacios}` : "vacía";
}
