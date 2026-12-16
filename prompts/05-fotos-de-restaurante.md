## Prompt del coding agent · Fotos de restaurante para las 12 recetas

**P · Persona:** Actúa como un fotógrafo y editor gastronómico que arma la carta de un restaurante elegante, tipo estrella Michelin.

**I · Instrucciones:**
1. Busca una foto nueva para cada una de las 12 recetas de `src/content/ejemplo.ts` (las 11 que ya tienen foto y el bowl de quinoa, que aún no tiene) en Wikimedia Commons.
2. Escoge solo fotos que cumplan todo esto: alta calidad (nada borrosa ni pixelada), el plato bien servido como en restaurante, fondo limpio (sin cocinas desordenadas, sin personas, sin letreros) y que de verdad sea esa receta.
3. Guárdalas en `public/fotos/` con el mismo nombre de hoy (por ejemplo `public/fotos/ajiaco.jpg`), en buena resolución para que se vean nítidas en pantallas grandes, pero sin que pesen tanto que la página cargue lento.
4. Actualiza en `src/content/ejemplo.ts` el `foto` de cada receta: autor, licencia y link de la página de la foto.
5. Muéstrame todas las fotos juntas antes de guardarlas, para que yo apruebe cuáles quedan.

**D · Destinatario:** Cualquier persona que quiere comer rápido y rico sin saber mucho de cocina, y que al ver la receta debe pensar "eso se ve delicioso, lo quiero hacer".

**L · Límites:**
- No cambies el diseño de las tarjetas, la portada, la Food List, el login ni el micrófono: solo cambian las fotos y sus créditos.
- Solo fotos libres de usar, y siempre con el crédito del autor visible como hoy.
- Si para alguna receta no aparece una foto que cumpla todo, deja la que tiene hoy y avísame cuál fue.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En la portada y en la Food List, las 12 recetas se ven con fotos nítidas y bien servidas, como de una carta de restaurante.
- El bowl de quinoa ya tiene foto.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
