## Prompt del coding agent · "Muéstrame lo que tienes en la nevera" e íconos propios

**P · Persona:** Actúa como diseñador de marca e íconos para apps de comida para jóvenes.

**I · Instrucciones:**
1. **Nuevo nombre:** cambia "Food List" por **"Muéstrame lo que tienes en la nevera"** en toda la app: botón principal de la portada, título de la página, accesos rápidos de Mi cuenta y la lista del Plan Gratis. La dirección de la página (`/food-list`) se queda igual para que no se rompan los links.
   - Donde el espacio sea pequeño (por ejemplo en celular o en los accesos rápidos), usa la versión corta **"Mi nevera"**.
   - Como el Plan Pro ya tiene "🧊 Mi nevera", cámbialo a **"Nevera guardada: recuerda tus ingredientes"** para que no se confundan.
2. **Íconos propios de SolvEat:** crea un set de íconos dibujados (SVG) en `src/components/Iconos.tsx`, con el mismo estilo: líneas redondeadas y gruesas, colores de la marca (naranja #FF7A00, verde #2E9E5B y blanco).
   - El ícono estrella es el **gorrito de chef**: solo el gorro, naranja (o blanco sobre fondo naranja). Reemplaza al 👨‍🍳 en "Empezar a cocinar", "Consejos del chef", el modo cocina y el Plan Gratis.
   - Reemplaza también los emojis de la interfaz por íconos del set: 🍳 sartén, 🔍 lupa, ❤️/🤍 corazón (lleno y vacío), 🛒 carrito, 📅/🗓️ calendario, 🎤 micrófono, ⏱️ reloj, 🎬 play, ✨ destello, 🌱 hojita, 🧊 nevera, ✅/✓ check y ✕ cerrar.
   - Las animaciones que ya tienen (latido del corazón, corazoncitos, rebote, etc.) se mantienen con los íconos nuevos.
3. Las **banderas de los países** y los emojis dentro del texto de las recetas se quedan como están.

**D · Destinatario:** Jóvenes y personas que quieren cocinar con lo que tienen en casa: que la app se sienta propia, cuidada y no genérica.

**L · Límites:**
- No cambies colores, letras, animaciones, recetas, fotos, el modo cocina, las favoritas, el menú de la semana ni los planes (solo sus íconos y el nombre del punto 1).
- No uses librerías de íconos externas: dibújalos en SVG dentro del proyecto.
- Usa solo el stack del proyecto.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En la portada el botón dice "Muéstrame lo que tienes en la nevera" y en el paso a paso el botón "Empezar a cocinar" tiene el gorrito de chef naranja.
- Ya no se ven emojis en botones, tarjetas ni planes: todos son íconos con el estilo de SolvEat.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
