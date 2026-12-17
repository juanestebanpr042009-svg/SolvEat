```
## Prompt del coding agent · El asistente de voz maneja la página

**P · Persona:** Actúa como desarrollador web experto en asistentes de voz de ElevenLabs para apps de cocina.

**I · Instrucciones:**
1. Conecta "herramientas del navegador" (client tools) al asistente de voz que ya está en src/components/AgenteVoz.tsx. Escucha el evento "elevenlabs-convai:call" del widget y entrega las herramientas en event.detail.config.clientTools. Son 4 herramientas:
   - poner_ingredientes { ingredientes: texto, por ejemplo "huevo, tomate" }: lleva a /food-list, pone esos ingredientes en la lista, muestra las 3 recetas y le devuelve al asistente sus nombres y qué falta en cada una.
   - abrir_receta { receta: nombre de la receta }: abre el paso a paso de esa receta (busca por nombre sin importar tildes ni mayúsculas, entre las 62) y le devuelve al asistente los ingredientes.
   - empezar_a_cocinar {}: abre el modo cocina de la receta abierta y le devuelve el paso 1.
   - siguiente_paso {}: pasa al siguiente paso del modo cocina (igual que tocar "Listo") y le devuelve el texto del paso nuevo y su tiempo. En el último paso muestra la pantalla de "¡Buen provecho!".
   Si algo no se puede (por ejemplo no hay receta abierta), la herramienta le devuelve al asistente un mensaje claro para que lo diga en voz alta.
2. Para que la llamada no se corte, los cambios de página se hacen sin recargar (con el router de Next). La pantalla de recetas (FoodList.tsx) y el modo cocina (ModoCocina.tsx) escuchan esas órdenes, por ejemplo con un pequeño puente de eventos en src/lib/.
3. Cuenta en PostHog cuando el asistente usa una herramienta: evento "asistente_accion" con { accion }.
4. Actualiza agente-de-voz.md: agrega a las indicaciones del agente cuándo usar cada herramienta (usarlas siempre en vez de solo decir las recetas, y decir "listo" → siguiente_paso), y una sección nueva "5. Herramientas" con cada herramienta tal como hay que crearla en el panel de ElevenLabs (tipo Client, nombre, descripción, parámetros y "Wait for response" activado).

**D · Destinatario:** Jóvenes y personas que cocinan en casa con el celular en la mano (o con las manos sucias) y quieren que SolvEat les responda y avance con la voz.

**L · Límites:**
- No cambies recetas, fotos, colores, íconos, favoritas, menú de la semana, planes ni el filtro por tiempo. Todo lo que hoy se hace tocando debe seguir funcionando igual.
- El asistente solo usa recetas del recetario de SolvEat, no inventa.
- Usa solo el stack del proyecto (ElevenLabs ya está). El id del agente no es secreto; ninguna clave secreta va en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (el asistente sigue en ventanita).

**E · Estructura y cómo sabremos que quedó:**
- En el link, en el celular, le digo al asistente "tengo huevo y tomate" y la página me muestra las 3 recetas; digo "quiero la arepa de huevo" y se abre; digo "empecemos" y se abre el modo cocina; digo "listo" y pasa al siguiente paso. La llamada no se corta en ningún momento.
- Dime paso a paso qué herramientas tengo que crear en el panel de ElevenLabs (o hazlo tú si se puede).
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
```

**Siguientes pasos (para después):** paso_anterior y repetir el reloj por voz; que el asistente pueda guardar la receta en favoritas.
