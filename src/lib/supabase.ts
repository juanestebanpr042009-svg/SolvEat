import { createClient } from "@supabase/supabase-js";

// Conexión a la despensa (Supabase). Solo se usa en el servidor:
// la llave secreta nunca llega al navegador.
export function despensa() {
  const url = process.env.SUPABASE_URL;
  const llave = process.env.SUPABASE_SECRET_KEY;
  if (!url || !llave) return null;
  return createClient(url, llave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
