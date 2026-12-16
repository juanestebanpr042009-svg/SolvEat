## Prompt del coding agent · SolvEat más interactivo y animado

**P · Persona:** Actúa como diseñador de interacción (motion designer) de apps de comida, experto en animaciones suaves que hacen sentir una app viva y divertida sin volverla lenta.

**I · Instrucciones:**
1. **Botones vivos (en toda la app):** al pasar el mouse crecen un poquito y su sombra se hace más fuerte; al tocarlos se "hunden" un instante. Aplícalo a los botones principales (Food List, Entrar, Guardar, Ver receta, Empezar a cocinar, Listo, Escoger).
2. **Portada (`src/app/page.tsx`) con más diseño y color:**
   - Fondo con formas suaves y difuminadas (manchas de color) en el naranja y el verde de la marca, que se mueven muy lento.
   - Las 3 fotos del collage aparecen con una animación de entrada y flotan suavemente; al pasar el mouse se acercan un poco.
   - El título y el botón aparecen uno tras otro al cargar la página.
   - Las secciones "Cómo funciona" y "Por qué SolvEat" aparecen deslizándose cuando la persona baja con el scroll, y sus tarjetas tienen íconos grandes con fondos de color.
3. **Food List:**
   - Cada ingrediente que se agrega aparece con un pequeño "pop".
   - Las 3 tarjetas de recetas entran una tras otra, y al pasar el mouse la foto hace zoom suave.
   - La barra "Tienes X de Y" se llena con animación.
   - El cambio entre pantallas (ingredientes → recetas → paso a paso) se ve con una transición suave.
4. **Favoritas:** al tocar 🤍 Guardar, el corazón late y salen corazoncitos pequeños.
5. **Modo cocina:**
   - Al tocar "Listo ✓" el paso actual sale y el nuevo entra deslizándose.
   - Cuando un reloj llega a cero, el círculo late.
   - Al terminar la receta, la pantalla "¡Buen provecho! 🎉" lanza una lluvia de confeti con los colores de la marca y el 🎉 rebota.
6. **Menú de la semana:** al escoger una receta, la casilla se llena con una animación, y al marcar algo en la lista de compras, la casilla hace un pequeño ✓ animado.
7. Respeta a las personas que tienen activado "reducir movimiento" en su celular o computador: para ellas, las animaciones se apagan o se vuelven mínimas.

**D · Destinatario:** Cualquier persona que quiere comer rápido y rico sin saber mucho de cocina; la app debe sentirse divertida y moderna, pero seguir siendo elegante.

**L · Límites:**
- No cambies los colores de la marca (naranja #FF7A00 y verde #2E9E5B), las fotos, los textos, las recetas ni cómo funcionan las cosas: solo se agregan animaciones y diseño.
- Animaciones suaves y cortas (menos de medio segundo), que no hagan esperar a nadie ni hagan la página lenta.
- Hazlas con CSS y Tailwind; no agregues servicios nuevos. Si hace falta una librería pequeña para el confeti, que sea solo esa y explícame por qué.
- No toques el login, las favoritas ni el menú por dentro (lo que se guarda en Supabase), solo cómo se ven.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link, la portada se ve con más color y movimiento; los botones reaccionan al pasar el mouse y al tocarlos.
- Al guardar una favorita el corazón late, y al terminar una receta en el modo cocina sale confeti.
- Todo sigue funcionando igual que antes y la página carga rápido en el celular.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
