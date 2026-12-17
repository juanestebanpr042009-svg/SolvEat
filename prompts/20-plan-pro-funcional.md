```
## Prompt del coding agent · Plan Pro funcional (modo prueba)

**P · Persona:** Actúa como desarrollador web experto en planes de suscripción y seguridad para apps de jóvenes.

**I · Instrucciones:**
1. Supabase: crea la tabla "planes" (user_id de WorkOS, plan "gratis" o "pro", prueba_hasta, creado). Con RLS activo y leída/escrita solo desde el servidor, igual que favoritas y menu_semana. Quien no tiene fila es Gratis.
2. Activar Pro: en Mi cuenta, el botón "Probar 6 días gratis" abre un formulario de tarjeta de PRUEBA (nombre en la tarjeta, número, vencimiento MM/AA y CVC, con el aviso "Modo prueba: no se cobra nada, usa 4242 4242 4242 4242"). Solo acepta ese número de prueba, un vencimiento futuro y un CVC de 3 dígitos. Al aceptar, guarda en Supabase plan "pro" con prueba_hasta = hoy + 6 días y muestra "¡Bienvenido al Plan Pro!" con confeti. El número de tarjeta, el vencimiento y el CVC NUNCA se guardan ni se mandan a ningún lado (ni Supabase, ni PostHog, ni la consola); solo se revisan y se olvidan.
3. Mi cuenta muestra el plan real: "Plan Gratis" o "Plan Pro · prueba hasta [fecha]", y un botón "Cancelar Plan Pro" que vuelve a Gratis (con confirmación). Cuando acaba la prueba, sigue siendo Pro (en modo prueba no se cobra).
4. Bloqueos para el plan Gratis (revisados en el servidor, no solo en pantalla):
   - Menú de la semana y lista de mercado (/mi-semana y /mi-semana/compras): muestran una tarjeta amable con candado "Esto es del Plan Pro" y el botón para probarlo 6 días gratis.
   - Favoritas: máximo 2. Al intentar guardar la tercera, sale "Con el Plan Gratis puedes guardar 2 favoritas. Pásate al Pro para tener infinitas" con link a los planes. Si alguien ya tenía más, no se borran.
   - En Mi cuenta, los números y accesos rápidos de menú y mercado llevan un candadito si es Gratis.
5. "Ver video" queda gratis para todos: quita la etiqueta "Pro" del botón y quita el video de la lista del Plan Pro si aparece.
6. Administradora: mi correo va en la variable de entorno ADMIN_EMAIL (en .env.local y en Vercel, nunca en el código). Esa cuenta es Pro siempre, sin tarjeta. Crea la página /admin, que solo se abre con esa cuenta (cualquier otra ve "Esta página no existe"): muestra cuántas personas son Gratis y cuántas Pro, y una tabla de las cuentas Pro con su fecha de inicio y de fin de prueba. Dime paso a paso cómo poner ADMIN_EMAIL en Vercel.
7. PostHog: eventos "plan_pro_activado" y "plan_pro_cancelado" (sin correos ni datos de la tarjeta).
8. Actualiza la parte de planes del agente de voz (agente-de-voz.md) para que explique cómo activar el Pro en modo prueba.

**D · Destinatario:** Las personas que usan SolvEat (cualquier persona que quiere cocinar rápido con lo que tiene) y yo como dueña/dueño que quiere ver quién usa el Plan Pro.

**L · Límites:**
- No guardes ni mandes datos de tarjeta a ningún lado. No conectes servicios de pago: es modo prueba.
- No cambies recetas, fotos, íconos, colores, el asistente de voz, el filtro por tiempo ni los precios. "Nevera guardada" sigue como "Muy pronto".
- Sin cuenta se sigue pudiendo buscar recetas y usar el paso a paso.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Con una cuenta normal: /mi-semana sale bloqueado y no deja guardar una 3.ª favorita; pongo la tarjeta 4242 4242 4242 4242 y me vuelvo Pro con prueba de 6 días, y ya puedo usar el menú y guardar más favoritas. Con otra tarjeta sale "Usa la tarjeta de prueba".
- Con mi cuenta: soy Pro siempre y /admin me muestra quién es Pro. Con otra cuenta, /admin no existe.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
```

**Siguientes pasos (para después):** cobrar de verdad con un servicio de pagos (fuera del stack del vacacional); "Nevera guardada" funcional.
