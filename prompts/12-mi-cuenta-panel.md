## Prompt del coding agent · Mi cuenta como panel de bienvenida

**P · Persona:** Actúa como diseñador de apps para jóvenes y desarrollador web, experto en paneles (dashboards) llamativos y fáciles de entender.

**I · Instrucciones:**
1. Rediseña `src/app/mi-cuenta/page.tsx` como un panel de bienvenida, en este orden de arriba hacia abajo:
2. **Banner de bienvenida:** "¡Bienvenido a SolvEat, [nombre]! 👋" con una frase corta, fondo de colores de la marca con las manchas animadas que ya usa la portada, una etiqueta "🌱 Plan Gratis" y el botón "Food List" que ya existe.
3. **Tus números:** tres cajitas de colores con un número grande que cuenta desde 0 al entrar:
   - "❤️ X favoritas" (de la tabla `favoritas`).
   - "📅 X de 14 comidas planeadas" (de la tabla `menu_semana`).
   - "🛒 X ingredientes en tu lista" (calculado con `listaDeCompras` de `src/app/mi-semana/semana.ts`).
4. **"Hoy toca":** muestra el almuerzo y la cena del día de hoy según su menú de la semana (hora de Colombia), con foto, nombre, tiempo y un botón "Ver receta" que lleve a `/food-list?receta=id`. Si hoy no tiene nada planeado, muestra un mensaje amable con un botón "Planear mi semana →" que lleve a `/mi-semana`.
5. **Tus favoritas:** tarjetas con foto que se acercan al pasar el mouse, aparecen una tras otra y mantienen el botón "Quitar". Si no tiene favoritas, deja el mensaje que ya existe.
6. **Accesos rápidos:** tres botones grandes de colores con emoji para "🔍 Food List" (`/food-list`), "📅 Mi menú" (`/mi-semana`) y "🛒 Lista de compras" (`/mi-semana/compras`).
7. **"Muy pronto con Plan Pro ✨":** tarjetas con candado 🔒 para "🧊 Mi nevera", "🤖 Recetas infinitas con IA" y "📸 Fotos con IA", con la etiqueta "Muy pronto". No se pueden tocar todavía y no se cobra nada.
8. Agrega animaciones y vida a todo el panel, usando las clases que ya existen en `src/app/globals.css` (`entrar`, `pop`, `boton-vivo`, `Aparecer`, `mancha`): las secciones aparecen suave al bajar, las tarjetas suben un poquito al pasar el mouse y los botones se mueven al tocarlos.
9. Deja la lista de planes ("Plan Gratis" y lo que trae "Plan Pro") en un archivo de contenido fácil de editar, para que en el futuro se puedan agregar más cosas según el plan de cada persona.

**D · Destinatario:** Jóvenes y personas que cocinan en casa, que ya iniciaron sesión en SolvEat y quieren ver de un vistazo sus favoritas, su menú y su mercado.

**L · Límites:**
- No cambies los colores (naranja #FF7A00 y verde #2E9E5B), las letras, las fotos ni las recetas.
- No cambies cómo funcionan el inicio y cierre de sesión (botón "Salir"), las favoritas, el menú de la semana ni la lista de compras.
- No agregues cobros ni servicios nuevos: los planes son solo visuales por ahora.
- Lee los datos solo desde el servidor, como ya se hace, y muestra solo los datos de la persona que inició sesión.
- Respeta a quien tiene activado "reducir movimiento".
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Al iniciar sesión en el link, "Mi cuenta" muestra el banner "¡Bienvenido a SolvEat!", los tres números que cuentan solos, "Hoy toca", las favoritas, los accesos rápidos y las tarjetas de "Plan Pro" con candado.
- Todo tiene color y animaciones, y en celular se ve ordenado una sección debajo de la otra.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
