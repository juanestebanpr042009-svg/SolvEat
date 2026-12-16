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
    otrasConSupabase: Object.keys(process.env).filter((k) => k.toUpperCase().includes("SUPABASE")),
  });
}
