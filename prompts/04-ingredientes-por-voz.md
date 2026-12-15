## Prompt del coding agent · Decir mis ingredientes por voz

**P · Persona:** Actúa como un diseñador de apps fáciles de usar y un desarrollador web que sabe usar el reconocimiento de voz del navegador.

**I · Instrucciones:**
1. En la pantalla 1 del Food List (`src/app/food-list/FoodList.tsx`), agrega un **botón de micrófono 🎤** redondo dentro del campo "¿Qué tienes en la nevera?", al lado derecho.
2. Usa el **reconocimiento de voz que trae el navegador** (Web Speech API), en español de Colombia (`es-CO`). No uses servicios externos ni claves.
3. Al tocar el micrófono, el botón cambia de color (naranja de la marca) con una animación suave de "escuchando" y aparece el texto "Te escucho… di tus ingredientes". Se puede tocar otra vez para parar.
4. Cuando la persona termina de hablar (por ejemplo: "tengo pollo, arroz, tomate y cebolla"), busca en lo que dijo **los ingredientes que existen en las recetas** de `src/content/ejemplo.ts` (sin importar tildes, mayúsculas ni plurales como "tomates" o "huevos", y reconociendo ingredientes de dos palabras como "carne molida" o "salsa de soya").
5. Agrega cada ingrediente encontrado como fichita en la lista, sin repetir los que ya estaban. Muestra un mensaje corto como "Agregué: pollo, arroz, tomate ✅".
6. Si dijo algo que no es ingrediente del recetario, ignóralo. Si no encontró ninguno, muestra: "No reconocí ingredientes 😅 Intenta otra vez o escríbelos".
7. Si el navegador no tiene reconocimiento de voz (por ejemplo algunos iPhone) o la persona no da permiso al micrófono, el botón no aparece o muestra un mensaje amable, y todo lo demás sigue funcionando escribiendo.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido con lo que tiene en la nevera y prefiere hablar en vez de escribir (por ejemplo, mientras mira la nevera).

**L · Límites:**
- No cambies el resto del Food List: sugerencias al escribir, fichitas con ✕, botón Guardar, las 3 recetas, el paso a paso, ni el diseño y los colores actuales.
- No conectes ElevenLabs ni otros servicios todavía: eso queda para la Capa 5.
- No guardes ni envíes el audio a ningún lado.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, desde Chrome (computador o Android), toco 🎤, digo "tengo pollo, arroz y cebolla" y aparecen las 3 fichitas solas.
- Toco Guardar y salen las 3 recetas como siempre.
- Si digo algo sin ingredientes, veo el mensaje amable.
- En un navegador sin voz, puedo seguir escribiendo normal.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
