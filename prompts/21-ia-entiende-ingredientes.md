```
## Prompt del coding agent · Una IA entiende mis ingredientes (OpenRouter)

**P · Persona:** Actúa como desarrollador web experto en IA para apps de cocina.

**I · Instrucciones:**
1. Crea en el servidor la ruta /api/entender. Recibe lo que la persona dijo (texto) y le pide a un modelo GRATIS de OpenRouter (de los que terminan en ":free") que lo analice. Le da la lista de ingredientes del recetario y le pide que responda solo en JSON con:
   - "tengo": los ingredientes del recetario que la persona dijo, aunque los diga distinto ("carne congelada de hace 3 días, creo que son chatas" → "carne de res"; "unos tomaticos" → "tomate").
   - "no_tenemos": lo que dijo que es comida pero no está en el recetario (por ejemplo "pulpo").
   La respuesta se revisa: solo se aceptan nombres que de verdad estén en el recetario. La clave va en OPENROUTER_API_KEY y el modelo en OPENROUTER_MODEL (en .env.local y en Vercel, nunca en el código). Dime paso a paso cómo sacar la clave gratis en openrouter.ai y ponerla en Vercel.
2. Si la IA falla, tarda más de 6 segundos, se acaba el límite gratis del día o no hay clave, usa la búsqueda de siempre (ingredientesEnTexto) para que SolvEat nunca deje de funcionar.
3. Úsala en los dos lugares de voz:
   - El micrófono de "Muéstrame lo que tienes en la nevera" (FoodList.tsx): lo que se dice pasa por /api/entender antes de agregarse a la lista.
   - Gustove: la herramienta poner_ingredientes (AgenteVoz.tsx) usa /api/entender.
4. Cuando hay ingredientes que no tenemos:
   - En la pantalla sale un aviso amable: "Todavía no tenemos recetas con pulpo, pero con chorizo y alcaparras puedes hacer…" y se muestran las recetas con los que sí hay.
   - Gustove lo dice en voz alta igual (la herramienta le devuelve cuáles no tenemos).
   - Si no hay ninguno del recetario: "Todavía no tenemos recetas con eso. Prueba con otro ingrediente como pollo, arroz o huevo."
5. PostHog: evento "ingredientes_entendidos" con { con_ia: sí/no, cantidad, no_tenemos: cantidad } (sin el texto que dijo la persona).
6. Actualiza agente-de-voz.md (indicaciones de Gustove) para que diga los ingredientes que no tenemos y proponga recetas con los demás.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido con lo que tiene y prefiere decir sus ingredientes con sus propias palabras, sin escribirlos exactos.

**L · Límites:**
- OpenRouter está permitido por los facilitadores solo para esto; usa solo modelos gratis. No mandes a OpenRouter datos personales: solo el texto de los ingredientes.
- Escribir ingredientes a mano y las sugerencias del buscador siguen igual (sin IA).
- No cambies recetas, fotos, íconos, colores, planes, el modo cocina ni el filtro por tiempo.
- Usa solo el stack del proyecto + OpenRouter. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Digo por el micrófono o a Gustove "tengo una carne congelada, chorizo, alcaparras y pulpo" y se agregan carne, chorizo y alcaparras; sale "Todavía no tenemos recetas con pulpo, pero con lo demás puedes hacer…" con 3 recetas.
- Si quito la clave de OpenRouter, todo sigue funcionando con la búsqueda de siempre.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
```

**Siguientes pasos (para después):** que Gustove (con la IA) invente recetas nuevas con lo que no tenemos.
