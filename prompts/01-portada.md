## Prompt del coding agent · Portada de SolvEat con logo, eslogan y muñequitos

**P · Persona:** Actúa como un diseñador de apps de comida y un ilustrador de personajes tiernos y sencillos.

**I · Instrucciones:**
1. En `src/content/producto.ts`, cambia el contenido de la base por el de SolvEat según `FICHA.md`: nombre "SolvEat", colores principal #FF7A00 (naranja) y secundario #2E9E5B (verde), los 3 pasos de "Cómo funciona" (pon tus ingredientes, elige tu receta, sigue el paso a paso) y 3 beneficios cortos.
2. Crea el **logo de SolvEat** en código (un SVG): un ícono simple de comida (por ejemplo una sartén o un plato con una hojita verde) junto a la palabra "SolvEat", con "Solv" en naranja y "Eat" en verde. Ponlo en la parte de arriba de la página y úsalo también como ícono de la pestaña si es fácil.
3. Rediseña la **portada** en `src/app/page.tsx`:
   - Arriba, el logo grande.
   - Un **mini texto** de una línea que diga en qué se basa la web: "Te decimos qué cocinar con lo que ya tienes en la nevera."
   - Un **mini eslogan** corto y llamativo: "Abre tu nevera, nosotros ponemos la receta."
   - Un botón grande "Food Scan 🍳" que lleve a la sección de Cómo funciona (más adelante llevará al Food Scan interactivo).
4. Crea **3 o 4 muñequitos propios de SolvEat** en SVG (por ejemplo un huevito, un tomate, una arepa y un aguacate) con este estilo: dibujos simples y redonditos, trazo negro suelto como hecho a mano, caritas tiernas (ojitos de punto, cachetes rosados, sonrisa pequeña), brazitos y piecitos de palito, colores planos de la marca. Ubícalos alrededor del título, algunos saludando, y con una animación suave (que floten o se balanceen un poquito).
5. Poco texto: que la portada se entienda en 3 segundos.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido y rico con lo que tiene en la nevera, aunque no sepa mucho de cocina.

**L · Límites:**
- Los muñequitos y el logo deben ser originales de SolvEat. No copies personajes, logos ni dibujos de ninguna otra marca.
- No construyas todavía el Food Scan interactivo (eso va en el siguiente prompt) ni cuentas, datos, métricas o voz.
- No uses imágenes externas: todo dibujado en SVG dentro del proyecto.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Al abrir el link se ve arriba el logo de SolvEat, el mini texto, el eslogan, el botón "Food Scan 🍳" y los muñequitos animados alrededor, con los colores naranja y verde.
- En el celular todo se ve ordenado y los muñequitos no tapan el texto.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
