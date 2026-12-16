## Prompt del coding agent · Plan Pro con precios y prueba gratis

**P · Persona:** Actúa como diseñador de apps para jóvenes, experto en páginas de planes y precios fáciles de entender.

**I · Instrucciones:**
1. En `src/content/planes.ts`, agrega a cada plan lo que incluye y sus precios:
   - **🌱 Plan Gratis ($0):** Food List, menú de la semana, lista de compras y **hasta 2 favoritas**.
   - **✨ Plan Pro:** todo lo del Gratis, más **❤️ favoritas infinitas** y **🧊 Mi nevera**.
   - Precios del Pro: **mensual $9.900 COP** y **anual $79.900 COP** con la etiqueta **"Ahorras 2 meses"**.
   - Prueba gratis: **6 días**.
2. En `src/app/mi-cuenta/page.tsx`, cambia la sección del Plan Pro (que está debajo de la bienvenida) por dos tarjetas de planes lado a lado:
   - Tarjeta **Plan Gratis** con la etiqueta "Tu plan actual" y su lista de lo que incluye con ✓.
   - Tarjeta **Plan Pro** más llamativa (borde y detalles naranja, etiqueta "✨ Recomendado") con su lista con ✓.
3. En la tarjeta del Pro pon un selector **Mensual / Anual** que, al tocarlo, cambie el precio con una animación suave. En "Anual" se ve la etiqueta "Ahorras 2 meses".
4. Debajo del precio, un botón grande **"Probar 6 días gratis"**. Al tocarlo no cobra nada: muestra un aviso bonito "Muy pronto 🚀 Estamos preparando el Plan Pro".
5. Usa las animaciones que ya existen (`entrar`, `pop`, `boton-vivo`, `Aparecer`).

**D · Destinatario:** Jóvenes y personas que cocinan en casa, que ya iniciaron sesión en SolvEat y quieren ver qué trae el Plan Pro.

**L · Límites:**
- No cobres nada ni agregues servicios de pago: los planes y precios son solo visuales por ahora.
- El límite de "hasta 2 favoritas" del Plan Gratis es **solo texto**: no bloquees a nadie al guardar favoritas.
- No vuelvas a poner tarjetas de IA (ni recetas con IA ni fotos con IA).
- No cambies los colores (naranja #FF7A00 y verde #2E9E5B), las letras, las fotos, las recetas ni las demás secciones de Mi cuenta.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (en celular las tarjetas van una debajo de la otra).

**E · Estructura y cómo sabremos que quedó:**
- En Mi cuenta, debajo de la bienvenida, se ven las tarjetas Plan Gratis y Plan Pro.
- Al tocar Mensual / Anual cambia el precio ($9.900 o $79.900 con "Ahorras 2 meses").
- Al tocar "Probar 6 días gratis" sale el aviso "Muy pronto 🚀" y no se cobra nada.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
