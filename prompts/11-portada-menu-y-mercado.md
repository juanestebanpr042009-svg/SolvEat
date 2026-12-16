## Prompt del coding agent · Portada: menú de la semana, lista de mercado e "Iniciar sesión"

**P · Persona:** Actúa como diseñador de apps para jóvenes y desarrollador web.

**I · Instrucciones:**
1. En la portada (`src/app/page.tsx`), agrega una sección nueva después de "Cómo funciona" con un título tipo "Organiza tu semana y tu mercado" y una frase corta que explique que SolvEat arma tu menú de la semana y, con eso, tu lista de mercado.
2. En esa sección muestra una **vista previa de ejemplo** (no es el menú real de nadie):
   - A un lado, un mini calendario de la semana: 3 o 4 días (por ejemplo lunes, martes, miércoles) con almuerzo y cena, cada uno con la foto y el nombre de una receta de `src/content/ejemplo.ts`.
   - Al otro lado, una mini lista de mercado con 5 o 6 ingredientes de esas mismas recetas, algunos marcados con ✓.
   - En celular, el calendario va arriba y la lista abajo.
3. Debajo de la vista previa, pon un mensaje: "Para armar tu menú y tu lista de mercado, inicia sesión" con un botón "Iniciar sesión" que lleve a `/entrar`.
   - Si la persona ya inició sesión, en vez de eso muestra un botón "Ir a mi menú →" que lleve a `/mi-semana`.
4. En el botón de arriba a la derecha (`src/components/BotonCuenta.tsx`), cambia el texto "Entrar" por "Iniciar sesión". Si ya inició sesión, se queda como hoy (su inicial y su nombre).
5. Usa las mismas animaciones que ya tiene la portada (que la sección aparezca suave al bajar y botones con vida).

**D · Destinatario:** Jóvenes y personas que cocinan en casa y quieren saber qué hacer con lo que tienen en la nevera, y organizar sus comidas de la semana.

**L · Límites:**
- No cambies los colores (naranja #FF7A00 y verde #2E9E5B), las letras, las fotos, las recetas ni las demás secciones de la portada.
- No cambies cómo funcionan el inicio de sesión, el menú de la semana ni la lista de compras.
- La vista previa usa datos de ejemplo: no muestres datos reales de ningún usuario.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, la portada tiene una sección nueva con un mini calendario de comidas con fotos y una mini lista de mercado con ✓.
- Debajo aparece "Para armar tu menú y tu lista de mercado, inicia sesión" con el botón "Iniciar sesión" (o "Ir a mi menú →" si ya entraste).
- Arriba a la derecha dice "Iniciar sesión".
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
