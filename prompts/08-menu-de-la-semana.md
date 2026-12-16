## Prompt del coding agent · Menú de la semana, horario y lista de compras

**P · Persona:** Actúa como diseñador de apps de cocina y desarrollador web, que hace fácil organizar las comidas de toda la semana.

**I · Instrucciones:**
1. Crea una página nueva `/mi-semana` (solo para quien entró con su cuenta; si no ha entrado, que lo mande a entrar) y un enlace a ella desde "Mi cuenta", en la tarjeta "Mi menú de la semana" que hoy dice "Muy pronto".
2. En Supabase crea una tabla `menu_semana` con: `user_id` (texto, el id de WorkOS), `dia` (lunes a domingo), `comida` (almuerzo o cena) y `receta_id`. Una sola receta por día y comida para cada persona. Activa RLS sin políticas públicas, igual que en `favoritas`, y lee y escribe solo desde el servidor filtrando por el `user_id` de la sesión.
3. **Horario:** muestra una tabla de lunes a domingo con 2 casillas por día (Almuerzo y Cena). En cada casilla la persona escoge una de las 12 recetas o la deja vacía. Cada casilla llena muestra la foto pequeña, el nombre y el tiempo de la receta, y se puede cambiar o quitar. En celular, los días van uno debajo del otro.
4. Al escoger una receta, muéstrale primero sus favoritas ❤️ y después el resto de recetas.
5. Todo lo que escoja se guarda en su cuenta: si recarga la página o entra desde otro celular, su menú sigue ahí.
6. **Lista de compras:** debajo del horario, genera sola la lista con los ingredientes de todas las recetas del menú. Junta los repetidos en una sola línea con sus cantidades (por ejemplo "Pollo · 500 g (Arroz con pollo) + 400 g (Pollo teriyaki)"). Cada línea tiene una casilla ✅ para marcar lo que ya está en el carrito (puede guardarse solo en el navegador).
7. Agrega un botón "📋 Copiar lista" que copie la lista en texto, lista para pegar en WhatsApp.
8. La lista se actualiza sola cada vez que cambia el menú. Si el menú está vacío, muestra un mensaje amable invitando a escoger recetas.

**D · Destinatario:** Cualquier persona que quiere comer rápido y rico sin saber mucho de cocina, y que quiere organizar su semana y su mercado.

**L · Límites:**
- No cambies las recetas, las fotos, la Food List, el modo cocina, las favoritas, el login ni el micrófono.
- Cada persona ve y cambia solo su propio menú.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link entro con mi cuenta, voy a Mi cuenta → Mi menú de la semana, escojo recetas para varios días, recargo la página y el menú sigue ahí.
- Debajo veo la lista de compras con los ingredientes juntos, puedo marcar casillas y copiarla con "📋 Copiar lista".
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
