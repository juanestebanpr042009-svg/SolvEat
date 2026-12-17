import { entenderIngredientes } from "@/lib/entender";

// Recibe lo que la persona dijo y devuelve los ingredientes del recetario que entendió.
export async function POST(req: Request) {
  let texto = "";
  try {
    const datos = (await req.json()) as { texto?: unknown };
    texto = typeof datos.texto === "string" ? datos.texto : "";
  } catch {
    return Response.json({ error: "Falta el texto." }, { status: 400 });
  }
  if (!texto.trim()) return Response.json({ tengo: [], noTenemos: [], conIa: false });
  return Response.json(await entenderIngredientes(texto));
}
