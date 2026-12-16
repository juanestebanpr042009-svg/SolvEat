## Prompt del coding agent · Recetas más completas

**P · Persona:** Actúa como un chef profesional que escribe recetas claras para personas que no saben mucho de cocina, y como desarrollador web cuidadoso.

**I · Instrucciones:**
1. En `src/content/ejemplo.ts`, reescribe las 12 recetas con tus propias palabras (sin copiar recetas de otras páginas) para que sean más completas.
2. Cada receta debe tener de 8 a 12 pasos claros. Cambia cada paso para que tenga su texto y su tiempo en minutos (por ejemplo: "Sella el pollo" · 8 min). Los pasos rápidos, como "sirve" o "desmecha", no llevan tiempo.
3. Pon cantidades exactas en el detalle de cada ingrediente (por ejemplo "400 g de pechuga de pollo" en vez de "2 pechugas").
4. Agrega a cada receta 2 o 3 "Consejos del chef" cortos y útiles.
5. Revisa que el tiempo total de cada receta (`tiempoMin`) tenga sentido con la suma de los tiempos de sus pasos.
6. En la pantalla del paso a paso de la Food List, muestra el tiempo de cada paso junto al paso (por ejemplo ⏱️ 8 min) y una caja "Consejos del chef" al final, con el mismo estilo elegante que ya tiene la app.

**D · Destinatario:** Cualquier persona que quiere comer rápido y rico sin saber mucho de cocina.

**L · Límites:**
- No cambies los nombres cortos de los ingredientes (como "pollo", "arroz", "tomate"), porque con ellos la Food List encuentra las recetas. Solo cambia el detalle con la cantidad.
- No cambies las fotos, la portada, el diseño de las tarjetas, el login ni el micrófono.
- Todavía no hagas el temporizador: eso va en el siguiente prompt. Solo deja listo el tiempo de cada paso.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Al abrir cualquier receta en mi link veo de 8 a 12 pasos con su tiempo, ingredientes con cantidades exactas y la caja "Consejos del chef".
- Buscar con pollo, arroz y tomate sigue mostrando las mismas recetas que antes.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos:** Modo cocina: ver un paso a la vez con temporizador ▶️ y botón "Listo" para pasar al siguiente.
