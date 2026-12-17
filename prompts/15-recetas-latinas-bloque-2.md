## Prompt del coding agent · 50 recetas latinas · Bloque 2 (17 recetas)

**P · Persona:** Actúa como chef latinoamericano experto en recetas caseras fáciles y como desarrollador web.

**I · Instrucciones:**
1. En `src/content/recetas-latinas.ts`, agrega estas **17 recetas nuevas**, completas como las del Bloque 1: país con bandera, ingredientes con cantidades exactas, **todos los pasos que necesite cada receta** (sin límite, bien explicados y en orden), con tiempo en los pasos que lo necesitan, tiempo total, dificultad, porciones y 3 consejos del chef:
   - 🇨🇴 Sancocho de gallina · Changua · Huevos pericos
   - 🇸🇻 Pupusas de queso
   - 🇨🇷 Gallo pinto
   - 🇩🇴 Mangú con los tres golpes
   - 🇨🇺 Ropa vieja · Moros y cristianos
   - 🇵🇷 Mofongo
   - 🇧🇷 Feijoada · Coxinha
   - 🇨🇱 Pastel de choclo · Sopaipillas
   - 🇦🇷 Locro
   - 🇧🇴 Salteñas
   - 🇪🇨 Encebollado · Llapingachos
2. Las colombianas van en la categoría "Colombiana" y las demás en "Latinoamericana", igual que en el Bloque 1.
3. Para que el buscador las encuentre, usa los mismos nombres de ingredientes que ya existen cuando sea el mismo ingrediente (pollo, arroz, frijol, plátano verde, carne de res, huevo, queso…).
4. Las recetas de más de 1 hora van marcadas como "especial". El tiempo total nunca puede ser menor que la suma de los tiempos de los pasos.
5. Las recetas nuevas todavía no tienen foto: que se vea la tarjeta con el nombre que ya existe para eso.
6. Actualiza `agente-recetario.md` con las recetas nuevas, para que el agente de voz también las conozca.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido y rico con lo que tiene en casa, aunque no sepa mucho de cocina.

**L · Límites:**
- No cambies ni borres las 29 recetas que ya existen ni sus fotos.
- No cambies el botón "🎬 Ver video", los colores (naranja #FF7A00 y verde #2E9E5B), las letras, las animaciones, el modo cocina, las favoritas ni el menú de la semana.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, al buscar con "plátano verde" salen el mofongo y el mangú, con "frijol" salen el gallo pinto y la feijoada, y cada receta muestra su bandera.
- El botón "🎬 Ver video · Pro", el modo cocina, las favoritas y el menú de la semana funcionan con las recetas nuevas.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos:**
- Bloque 3 (16 recetas): 🇲🇽 Tamales, Tacos al pastor, Elote preparado, Sopa de tortilla, Tres leches, Churros con chocolate · 🇵🇪 Arroz chaufa, Papa a la huancaína, Anticuchos · 🇺🇾 Chivito · 🇦🇷 Alfajores de maicena · 🇨🇴 Arroz con leche, Buñuelos, Arepa de huevo · 🇻🇪 Tequeños, Cachapas.
- Fotos de las recetas nuevas con el prompt de `fotos-gemini.md`.
