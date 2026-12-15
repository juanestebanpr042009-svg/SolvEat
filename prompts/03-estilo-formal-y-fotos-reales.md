## Prompt del coding agent · SolvEat más formal, con recetas completas y fotos reales

**P · Persona:** Actúa como un diseñador de apps de restaurantes y revistas de cocina, y un desarrollador web.

**I · Instrucciones:**
1. **Recetas:** cambia las 10 recetas básicas de `src/content/ejemplo.ts` por estas **12 recetas más completas**, manteniendo la misma forma de datos (y agregando `dificultad: "Fácil" | "Media"` y el crédito de la foto):
   - Colombianas: arroz con pollo, bandeja paisa sencilla, sudado de pollo, arepas rellenas de pollo y queso.
   - Internacionales: pasta carbonara, pollo teriyaki con arroz, tacos de carne, lasaña de pollo, shakshuka (huevos en salsa de tomate).
   - Ligeras: bowl de quinoa con aguacate, ensalada César con pollo.
   - ⭐ Especial (+1 hora, `especial: true`): ajiaco santafereño.
   Cada una con ingredientes reales (cantidades sencillas como "2 huevos") y pasos más detallados (5 a 8 pasos).
2. **Fotos reales:** busca en **Wikimedia Commons** una foto real de cada plato con licencia libre (dominio público, CC0, CC BY o CC BY-SA). Descárgalas a `public/fotos/` en tamaño web (unos 800 px de ancho), una por receta. Ve despacio porque Wikimedia limita las peticiones. Guarda en cada receta el autor y la licencia de su foto, y muestra el crédito en letra pequeña (por ejemplo debajo de la foto en el paso a paso: "Foto: Autor · CC BY-SA 4.0").
3. **Food List formal:** rediseña las 3 pantallas en `src/app/food-list/` con estilo de app de restaurante: fondo blanco limpio, letras sobrias, mucho espacio, sombras suaves en vez de bordes negros gruesos y sin muñequitos. Las tarjetas de recetas llevan la **foto grande arriba** y debajo el nombre, ⏱️ tiempo, dificultad y "Tienes X de Y · te falta: …". El paso a paso abre con la foto grande de ancho completo. El naranja y el verde solo como detalles (botones, etiquetas, números de los pasos). Las recetas especiales llevan una etiqueta "⭐ Especial".
4. **Portada formal:** adapta `src/app/page.tsx` al mismo estilo elegante. **Cambia los muñequitos por un collage de 3 fotos reales** de las recetas (por ejemplo ajiaco, pasta carbonara y bowl de quinoa) con bordes redondeados y sombra suave. Mantén el logo, el mini texto, el eslogan y el botón "Food List", y ajusta "Cómo funciona" y "Por qué SolvEat" al nuevo estilo.
5. Usa `next/image` para las fotos, con un texto alternativo que diga qué plato es.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido y rico con lo que tiene en la nevera, aunque no sepa mucho de cocina.

**L · Límites:**
- No cambies el logo, el nombre SolvEat, el eslogan, el mini texto ni los colores de la marca (naranja #FF7A00 y verde #2E9E5B).
- Mantén cómo funciona el Food List: sugerencias al escribir, fichitas con ✕, botón Guardar, 3 recetas que más encajan, "te falta", mensaje "Ups…" cuando no hay recetas y el paso a paso con ✅.
- Solo fotos con licencia libre de Wikimedia Commons y siempre con su crédito. Nada de fotos de otras páginas.
- No agregues cuentas, base de datos, métricas ni voz todavía.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- La portada se ve elegante, con el collage de fotos reales en vez de muñequitos.
- En el Food List, con "pollo", "arroz" y "cebolla" veo 3 recetas con foto real, tiempo, dificultad y lo que me falta.
- Al abrir una receta veo la foto grande con su crédito, los ingredientes y 5 a 8 pasos.
- Todo se ve bien y es fácil de tocar desde el celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
