## Prompt del coding agent · Decir mis ingredientes por voz con ElevenLabs

**P · Persona:** Actúa como un diseñador de apps fáciles de usar y un desarrollador web que sabe conectar ElevenLabs de forma segura.

**I · Instrucciones:**
1. En la pantalla 1 del Food List (`src/app/food-list/FoodList.tsx`), agrega un **botón de micrófono 🎤** redondo dentro del campo "¿Qué tienes en la nevera?", al lado derecho.
2. Al tocarlo, graba la voz de la persona desde el navegador. El botón cambia a naranja con una animación suave de "escuchando" y aparece "Te escucho… di tus ingredientes". Al tocarlo otra vez se detiene la grabación (y se detiene sola a los 15 segundos).
3. Envía el audio a una **ruta del servidor** del proyecto (por ejemplo `src/app/api/voz/route.ts`). Esa ruta lo manda al servicio de **voz a texto de ElevenLabs (Scribe)** en español y devuelve solo el texto. La clave va en la variable `ELEVENLABS_API_KEY`, que se lee **solo en el servidor**.
4. Mientras espera la respuesta, muestra "Entendiendo… ⏳".
5. Con el texto (por ejemplo "tengo pollo, arroz, tomate y cebolla"), busca **los ingredientes que existen en las recetas** de `src/content/ejemplo.ts`, sin importar tildes, mayúsculas ni plurales ("tomates", "huevos"), y reconociendo ingredientes de dos palabras ("carne molida", "salsa de soya").
6. Agrega cada ingrediente encontrado como fichita, sin repetir. Muestra un mensaje corto como "Agregué: pollo, arroz, tomate ✅".
7. Si no encontró ninguno: "No reconocí ingredientes 😅 Intenta otra vez o escríbelos". Si la persona no da permiso al micrófono o ElevenLabs falla: un mensaje amable, y se puede seguir escribiendo normal.
8. Guíame paso a paso para crear mi clave en ElevenLabs y ponerla en `.env.local` y en las variables de entorno de mi proyecto en Vercel.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido con lo que tiene en la nevera y prefiere hablar en vez de escribir (por ejemplo, mientras mira la nevera).

**L · Límites:**
- No cambies el resto del Food List: sugerencias al escribir, fichitas con ✕, botón Guardar, las 3 recetas, el paso a paso, ni el diseño y los colores actuales.
- La clave de ElevenLabs **nunca** va en el código, en GitHub ni en el navegador: solo en `.env.local` y en Vercel, sin `NEXT_PUBLIC_`.
- No guardes el audio ni el texto en ningún lado: se usa una vez para sacar los ingredientes y se descarta.
- No construyas todavía el agente de voz de la Capa 5.
- Usa solo el stack del proyecto.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, toco 🎤, digo "tengo pollo, arroz y cebolla", toco otra vez y aparecen las 3 fichitas solas.
- Toco Guardar y salen las 3 recetas como siempre.
- Si digo algo sin ingredientes, veo el mensaje amable.
- La clave no aparece en GitHub ni en el código del navegador.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
