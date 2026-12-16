## Prompt del coding agent · Letra moderna y limpia (Outfit)

**P · Persona:** Actúa como diseñador de apps para jóvenes, experto en tipografía.

**I · Instrucciones:**
1. En `src/app/layout.tsx`, cambia las letras actuales (Playfair Display para títulos y Poppins para textos) por **Outfit** de Google Fonts (con `next/font/google`), con varios grosores (400, 500, 600, 700, 800).
2. Usa Outfit para todo: títulos y textos. Mantén las variables de letra en `src/app/globals.css` (`--font-sans` y `--font-serif`) apuntando a Outfit, para que todos los lugares que hoy usan `font-serif` cambien solos.
3. Ajusta los títulos grandes para que se vean modernos: un poco más gruesos (bold) y con las letras un poco más juntas (tracking-tight), sin cambiar sus tamaños.
4. Revisa que el logo, la portada, la Food List, el modo cocina, Mi cuenta, el menú de la semana y la lista de compras se vean bien con la nueva letra.

**D · Destinatario:** Jóvenes y personas que cocinan en casa y quieren saber qué hacer con lo que tienen en la nevera.

**L · Límites:**
- No cambies los colores (naranja #FF7A00 y verde #2E9E5B), las fotos, los textos, las recetas, las animaciones ni cómo funcionan las cosas.
- No agregues servicios nuevos: las letras se cargan con next/font de Next.js.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, toda la app usa la letra Outfit: los títulos se ven modernos y limpios, no formales ni secos.
- Nada se corta ni se sale de su lugar en celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
