## Prompt del coding agent · Menú de la semana más arriba y Plan Pro sin tarjeta

**P · Persona:** Actúa como diseñador y desarrollador web de apps para jóvenes que cuida que la demo salga perfecta.

**I · Instrucciones:**
1. En la portada (`src/app/page.tsx`), mueve la sección "Organiza tu semana y tu mercado" (`<PortadaSemana />`) para que salga justo después del inicio (el bloque con "Abre tu nevera, nosotros ponemos la receta" y las fotos), antes de "Cómo funciona". El resto de secciones queda en el mismo orden.
2. En la ventana de pago del Plan Pro (`FormularioTarjeta` en `src/app/mi-cuenta/Planes.tsx`), quita los campos de la tarjeta (nombre, número, fecha y código) y su revisión. Deja todo lo demás igual: el título "Prueba 6 días gratis", el plan y el precio escogidos (mensual o anual), la lista de lo que incluye si la tiene, y el botón de pagar o activar.
3. Cambia el aviso verde por: "Modo prueba: no se cobra nada y no te pedimos tarjeta." Al tocar el botón, se activa el Plan Pro con `activarPro()` como hoy: sale el mensaje de bienvenida con confeti y la cuenta se refresca como Pro.

**D · Destinatario:** Jóvenes y familias que entran a SolvEat, y el público del Demo Day que va a ver la demo en vivo.

**L · Límites:**
- No cambies los precios, los días de prueba, lo que incluye cada plan, el botón de cancelar ni la página de administración.
- No cambies el texto ni el diseño de la sección del menú de la semana: solo su posición.
- No guardes ni envíes datos de tarjeta en ninguna parte.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link, al bajar un poco desde el inicio, aparece "Organiza tu semana y tu mercado" antes de "Cómo funciona".
- En Mi cuenta → Plan Pro se abre la misma ventana de pago, pero sin campos de tarjeta. Con un solo toque en el botón quedas en Plan Pro, con el mensaje de bienvenida.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
