## Prompt del coding agent · 50 recetas latinas · Bloque 1 (botón de video + 17 recetas)

**P · Persona:** Actúa como chef latinoamericano experto en recetas caseras fáciles y como desarrollador web.

**I · Instrucciones:**
1. En `src/content/ejemplo.ts`, agrega a cada receta un campo **país** con su bandera (por ejemplo "🇵🇪 Perú"). A las 12 recetas que ya existen ponles el suyo (las colombianas 🇨🇴 Colombia; las internacionales, su país de origen).
2. Agrega estas **17 recetas nuevas**, completas como las que ya existen: ingredientes con cantidades exactas, **todos los pasos que necesite cada receta** (sin límite, bien explicados y en orden) con tiempo en los pasos que lo necesitan, tiempo total, dificultad, porciones y 3 consejos del chef:
   - 🇵🇪 Ceviche peruano · Lomo saltado · Ají de gallina · Causa limeña
   - 🇲🇽 Guacamole con totopos · Chilaquiles rojos · Quesadillas de queso y champiñones · Enchiladas verdes de pollo · Pozole rojo
   - 🇦🇷 Empanadas de carne · Milanesa a la napolitana · Choripán con chimichurri
   - 🇧🇷 Pão de queijo · Brigadeiros
   - 🇻🇪 Arepas reina pepiada · Pabellón criollo
   - 🇨🇴 Patacones con hogao
3. Para que el buscador las encuentre, usa los mismos nombres de ingredientes que ya existen cuando sea el mismo ingrediente (pollo, arroz, tomate, cebolla, huevo, queso…).
4. Las recetas de más de 1 hora van marcadas como "especial", igual que el ajiaco.
5. En la Food List (tarjetas de resultados y paso a paso), muestra la bandera y el país de cada receta.
6. En el paso a paso de cada receta, agrega un botón **"🎬 Ver video"** con una etiqueta pequeña **"Pro"**. Al tocarlo abre en una pestaña nueva la búsqueda de YouTube de esa receta (por ejemplo `https://www.youtube.com/results?search_query=receta+ceviche+peruano`). Por ahora funciona para todos.
7. Cuenta en PostHog cuando alguien toca el botón, con el evento `video_abierto` y el id y nombre de la receta.
8. Las recetas nuevas todavía no tienen foto: que se vea la tarjeta bonita con el nombre que ya existe para eso.
9. Actualiza `agente-recetario.md` con las recetas nuevas, para que el agente de voz también las conozca.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido y rico con lo que tiene en casa, aunque no sepa mucho de cocina.

**L · Límites:**
- No cambies ni borres las 12 recetas que ya existen (solo se les agrega el país) ni sus fotos.
- No inventes links de videos: solo el link de búsqueda de YouTube.
- No cambies los colores (naranja #FF7A00 y verde #2E9E5B), las letras, las animaciones, el modo cocina, las favoritas ni el menú de la semana.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, al buscar con "aguacate" sale el guacamole, con "pollo" salen también recetas nuevas como el ají de gallina, y cada receta muestra su bandera.
- En el paso a paso está el botón "🎬 Ver video · Pro" y abre YouTube con la búsqueda de esa receta.
- El modo cocina, las favoritas y el menú de la semana funcionan con las recetas nuevas.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos:**
- Bloque 2 (17 recetas): 🇨🇴 Sancocho de gallina, Changua, Huevos pericos · 🇸🇻 Pupusas de queso · 🇨🇷 Gallo pinto · 🇩🇴 Mangú con los tres golpes · 🇨🇺 Ropa vieja, Moros y cristianos · 🇵🇷 Mofongo · 🇧🇷 Feijoada, Coxinha · 🇨🇱 Pastel de choclo, Sopaipillas · 🇦🇷 Locro · 🇧🇴 Salteñas · 🇪🇨 Encebollado, Llapingachos.
- Bloque 3 (16 recetas): 🇲🇽 Tamales, Tacos al pastor, Elote preparado, Sopa de tortilla, Tres leches, Churros con chocolate · 🇵🇪 Arroz chaufa, Papa a la huancaína, Anticuchos · 🇺🇾 Chivito · 🇦🇷 Alfajores de maicena · 🇨🇴 Arroz con leche, Buñuelos, Arepa de huevo · 🇻🇪 Tequeños, Cachapas.
- Fotos de las recetas nuevas con el prompt de `fotos-gemini.md`.
