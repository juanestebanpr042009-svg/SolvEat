## Prompt del coding agent · Modo cocina con temporizador

**P · Persona:** Actúa como diseñador de apps de cocina y desarrollador web, pensando en alguien que tiene las manos ocupadas mientras cocina.

**I · Instrucciones:**
1. En la pantalla del paso a paso de la Food List (`src/app/food-list/FoodList.tsx`), agrega un botón grande "👨‍🍳 Empezar a cocinar" arriba de la preparación. Haz el modo cocina en un componente aparte, por ejemplo `src/app/food-list/ModoCocina.tsx`.
2. Al tocarlo se abre el modo cocina, que ocupa toda la pantalla y muestra un paso a la vez con letra grande. Arriba dice "Paso 3 de 10", con una barra de avance y el nombre de la receta.
3. Si el paso tiene tiempo (`min` en `src/content/ejemplo.ts`), muestra un reloj grande en círculo con la cuenta regresiva (por ejemplo 08:00) y los botones "▶️ Iniciar" y "⏸ Pausar". El reloj no arranca solo: arranca cuando la persona toca Iniciar.
4. Cuando el tiempo llega a cero, suena un "ding" corto (generado por el navegador, sin archivos de audio de otras páginas) y aparece el aviso "¡Tiempo! ⏰".
5. Agrega un botón "Listo ✓" que pase al siguiente paso en cualquier momento, y un botón "← Anterior" para devolverse. Al cambiar de paso, el reloj se reinicia con el tiempo del nuevo paso.
6. Al terminar el último paso, muestra una pantalla "¡Buen provecho! 🎉" con un botón para volver a la receta.
7. Agrega un botón "✕ Salir" para cerrar el modo cocina y volver a la receta.

**D · Destinatario:** Cualquier persona que quiere comer rápido y rico sin saber mucho de cocina, y que está cocinando con el celular al lado.

**L · Límites:**
- No cambies las recetas, las fotos, la búsqueda, el login ni el micrófono.
- La vista normal de la receta (ingredientes, pasos con su tiempo y consejos del chef) sigue igual; el modo cocina es un extra.
- Botones grandes y fáciles de tocar en celular.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link abro una receta, toco "Empezar a cocinar", inicio el reloj de un paso, lo pauso, paso al siguiente con "Listo ✓" y llego a "¡Buen provecho! 🎉".
- Al llegar a cero el reloj suena y muestra "¡Tiempo! ⏰".
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
