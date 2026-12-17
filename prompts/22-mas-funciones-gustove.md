```
## Prompt del coding agent · Más funciones para Gustove

**P · Persona:** Actúa como diseñador de personajes y desarrollador web experto en asistentes de voz de ElevenLabs para apps de cocina para jóvenes.

**I · Instrucciones:**
1. Personaje Gustove: dibuja en SVG (public/gustove.svg) un muñequito de chef propio y amigable: cara redonda, bigote, sonrisa, gorrito de chef naranja (#FF7A00) con detalle verde (#2E9E5B), estilo de líneas redondeadas como los íconos de SolvEat. Úsalo como imagen del asistente en vez de la bolita (atributo avatar-image-url del widget en AgenteVoz.tsx).
2. Botón del asistente: que diga "Llamar a Gustove", en naranja (#FF7A00) con letra blanca, y los demás textos del widget en español con su nombre (por ejemplo "¿Cocinamos juntos?", "Colgar", "Gustove te escucha…", "Gustove está hablando…"). Usa los atributos o la configuración del widget que permita ElevenLabs; si algo solo se cambia en el panel de ElevenLabs, dime exactamente dónde.
3. Presentación: el primer mensaje y las indicaciones de agente-de-voz.md dicen siempre "¡Hola! Soy Gustove, tu chef de SolvEat…" y que si le preguntan quién es, responde que es Gustove.
4. Reloj por voz: agrega 3 herramientas del navegador nuevas en AgenteVoz.tsx que el modo cocina (ModoCocina.tsx) cumple igual que si tocara los botones:
   - iniciar_reloj {}: arranca (o sigue) el reloj del paso actual. Si el paso no tiene tiempo, se lo dice a Gustove.
   - pausar_reloj {}: lo pausa.
   - reiniciar_reloj {}: lo vuelve a empezar desde el principio.
   Gustove inicia el reloj solo cuando lee un paso con tiempo ("Listo, puse el reloj de 5 minutos") y avisa cuando suena.
5. Lista animada de ingredientes: herramienta nueva anotar_ingrediente { ingrediente }. Cada vez que digo un ingrediente, Gustove la usa y se abre (si no está abierta) una pestañita/panel en la página "Tu nevera" donde el ingrediente aparece con animación (entra con rebote): con check verde si está en el recetario y en gris con "no lo tenemos" si no está (usa la misma revisión de /api/entender o la búsqueda de siempre). Se puede cerrar con una X. Cuando digo que ya terminé, Gustove usa poner_ingredientes con todos y el panel se cierra con animación y se ven las 3 recetas.
6. Actualiza agente-de-voz.md: parte 3 (cuándo usar anotar_ingrediente y las herramientas del reloj) y parte 5 (cómo crear las 4 herramientas nuevas en ElevenLabs, tipo Client con "Wait for response").

**D · Destinatario:** Jóvenes y cualquier persona que cocina en casa con el celular al lado y quiere que Gustove le ayude por voz, con las manos libres.

**L · Límites:**
- No uses imágenes ni personajes de otras marcas: Gustove es un dibujo propio. Sin librerías de íconos ni de animación externas.
- No cambies recetas, fotos, colores de la marca, planes, el filtro por tiempo ni las herramientas que ya funcionan (poner_ingredientes, abrir_receta, empezar_a_cocinar, siguiente_paso).
- Todo lo que hace Gustove también se puede hacer tocando la pantalla.
- Usa solo el stack del proyecto (+ OpenRouter que ya está). Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (el panel de la nevera no tapa el botón de Gustove).

**E · Estructura y cómo sabremos que quedó:**
- En el link veo a Gustove dibujado y el botón naranja "Llamar a Gustove"; al contestar dice "Soy Gustove".
- Le digo "tengo huevo… tomate… pulpo" y en el panel van apareciendo huevo ✓, tomate ✓ y pulpo en gris; digo "ya" y salen las recetas.
- En el modo cocina, Gustove arranca el reloj solo; digo "pausa el reloj", "sigue" y "otra vez" y el reloj hace caso.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
```

**Siguientes pasos (para después):** que Gustove pueda guardar favoritas y agregar recetas al menú de la semana por voz.
