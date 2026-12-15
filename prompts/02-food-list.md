## Prompt del coding agent · Food List: de mis ingredientes al paso a paso

**P · Persona:** Actúa como un diseñador de apps de comida fáciles de usar y un desarrollador web.

**I · Instrucciones:**
1. Crea `src/content/ejemplo.ts` con **10 recetas de ejemplo** caseras y fáciles (por ejemplo: arroz con huevo, arepa con queso, pasta con tomate, huevos pericos, pollo a la plancha, sopa de verduras, tostadas de aguacate, papas criollas, quesadilla, calentado). Cada receta tiene: nombre, emoji o dibujo que la represente, tiempo en minutos, lista de ingredientes y pasos numerados. Usa la misma forma que se guardará después en la base de datos (según `FICHA.md`), para que en la Capa 3 sea fácil cambiarla por datos reales.
2. Crea la página **Food List** (por ejemplo en `/food-list`) y haz que el botón "Food List 🍳" de la portada lleve ahí.
3. **Pantalla 1 · Ingredientes:** un campo grande que diga "¿Qué tienes en la nevera?". Mientras la persona escribe, aparecen sugerencias de ingredientes que existen en las recetas. Al tocar una sugerencia, el ingrediente se agrega como una "fichita" en una lista visible debajo, con una ✕ para quitarlo. Un botón "Guardar" lleva a la siguiente pantalla (y no se puede tocar si la lista está vacía).
4. **Pantalla 2 · Recetas:** muestra las **3 recetas que más ingredientes tienen en común** con la lista de la persona. Cada una va en una tarjeta con su "foto", su nombre, el tiempo (⏱️ 15 min) y una línea como "Tienes 3 de 4 · te falta: cebolla". Si ninguna receta encaja, muestra: "Ups, aún no tenemos recetas con eso 😅 Prueba agregando otro ingrediente" y un botón para volver. La persona toca una tarjeta para escogerla.
5. **Pantalla 3 · Paso a paso:** muestra la receta escogida con su "foto", el tiempo, sus ingredientes (marcando cuáles ya tiene la persona ✅) y los pasos numerados. Un botón para volver a las recetas y otro para empezar de nuevo.
6. Como "fotos de ejemplo" usa un recuadro redondeado con el color de la marca y un emoji grande o un dibujito en SVG de la comida. No uses fotos de internet.
7. Poco texto y botones grandes: que se entienda sin leer instrucciones. Usa el mismo estilo de la portada (bordes negros gruesos, sombra, bordes redondeados) y, si queda bien, un muñequito que acompañe cada pantalla.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido y rico con lo que tiene en la nevera, aunque no sepa mucho de cocina.

**L · Límites:**
- No cambies la portada, el logo, los muñequitos ni los colores de la marca (naranja #FF7A00 y verde #2E9E5B).
- No agregues cuentas, base de datos, métricas ni voz todavía: todo funciona con las recetas de `src/content/ejemplo.ts`.
- No uses imágenes externas ni servicios nuevos.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link toco "Food List 🍳", escribo "hue", toco "huevo", agrego "arroz" y "tomate", toco Guardar y veo 3 recetas con su tiempo y lo que me falta.
- Toco una receta y veo sus ingredientes y pasos numerados.
- Si escribo un ingrediente raro que no está en ninguna receta, veo el mensaje amable.
- Todo se ve bien y es fácil de tocar desde el celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
