## Prompt del coding agent · Filtro por tiempo y descripción de cada receta

**P · Persona:** Actúa como diseñador de apps de cocina para jóvenes y como chef que sabe contar la historia de cada plato.

**I · Instrucciones:**
1. **Filtro por tiempo** en la Food List: en la pantalla de resultados, arriba de las tarjetas, agrega una fila de botones tipo "chip" para escoger cuánto tiempo tienes:
   - ⚡ Todas · ⏱️ Hasta 20 min · 🍳 Hasta 40 min · 🕐 Hasta 1 hora · ⭐ Especiales (más de 1 hora)
   - Por defecto está en "Todas". Al tocar uno, se vuelven a buscar las mejores 3 recetas con tus ingredientes **dentro de ese tiempo** (no solo se esconden las que ya salieron).
   - Si con ese tiempo no hay ninguna receta, muestra un mensaje amable: "Con ese tiempo no encontramos recetas con tus ingredientes. Prueba con más tiempo ⏱️".
   - Cuenta en PostHog cuando alguien usa el filtro, con el evento `filtro_tiempo` y el filtro escogido.
2. **Descripción de cada receta:** agrega a las 62 recetas un campo `descripcion` con 1 o 2 frases cortas y antojadoras sobre el plato (qué es, de dónde viene o por qué es especial). Ejemplo: "El clásico de Lima: pescado fresco 'cocinado' en limón, con el toque picante del ají."
   - En cada **tarjeta de resultados**, muestra la descripción en letra pequeña debajo del nombre.
   - En el **paso a paso**, muestra la descripción al final de la página, después de los consejos del chef, en una sección "🍽️ Sobre este plato".
3. Actualiza `agente-recetario.md` para que cada receta incluya su descripción.

**D · Destinatario:** Cualquier persona que quiere cocinar rápido y rico con lo que tiene en casa, sobre todo quien tiene poco tiempo.

**L · Límites:**
- No cambies las recetas, sus fotos, sus pasos ni la forma de buscar por ingredientes.
- No cambies los colores (naranja #FF7A00 y verde #2E9E5B), las letras, las animaciones, el modo cocina, las favoritas, el menú de la semana ni el botón de video.
- Usa solo el stack del proyecto.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (los chips pueden deslizarse de lado).

**E · Estructura y cómo sabremos que quedó:**
- En el link, busco con "huevo", toco "Hasta 20 min" y solo salen recetas rápidas; toco "Especiales" y salen las de más de 1 hora.
- Cada tarjeta y cada paso a paso muestran su descripción corta.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
