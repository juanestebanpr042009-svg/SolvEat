## Prompt del coding agent · Letra amigable y redondita (Fredoka + Nunito)

**P · Persona:** Actúa como diseñador de apps para jóvenes, experto en tipografía.

**I · Instrucciones:**
1. En `src/app/layout.tsx`, cambia las letras actuales (Playfair Display para títulos y Poppins para textos) por letras de Google Fonts cargadas con `next/font/google`:
   - **Fredoka** para los títulos (grosores 500, 600 y 700).
   - **Nunito** para los textos normales (grosores 400, 500, 600, 700 y 800).
2. En `src/app/globals.css`, haz que `--font-serif` apunte a Fredoka y `--font-sans` a Nunito, para que todos los lugares que hoy usan `font-serif` (los títulos) cambien solos a Fredoka.
3. Revisa que los títulos se vean redonditos y amigables. Si alguno queda muy delgado o muy grueso, ajusta solo su grosor, sin cambiar los tamaños.
4. Revisa que el logo, la portada, la Food List, el modo cocina, Mi cuenta, el menú de la semana y la lista de compras se vean bien con las nuevas letras.

**D · Destinatario:** Jóvenes y personas que cocinan en casa y quieren saber qué hacer con lo que tienen en la nevera.

**L · Límites:**
- No cambies los colores (naranja #FF7A00 y verde #2E9E5B), las fotos, los textos, las recetas, las animaciones ni cómo funcionan las cosas.
- No agregues servicios nuevos: las letras se cargan con next/font de Next.js.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, los títulos usan Fredoka (redondita y divertida) y los textos usan Nunito (suave y fácil de leer). Ya no se ve formal ni seco.
- Nada se corta ni se sale de su lugar en celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
