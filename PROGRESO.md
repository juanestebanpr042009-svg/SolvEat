# Progreso del producto

Las skills de cada capa actualizan este archivo. Escribe `/mi-progreso` para ver dónde vas.

- [x] Capa 0 · La idea — `/ficha-de-producto`
- [x] Capa 1 · Mi producto en internet — `/capa-1-mi-landing`
- [x] Capa 2 · Cuentas de usuario (WorkOS) — `/capa-2-cuentas`
- [x] Pantalla principal (tiempo de producto) — `/coding-agent`
- [x] Capa 3 · Datos reales (Supabase) — `/capa-3-datos`
- [x] Capa 4 · Métricas (PostHog) — `/capa-4-metricas`
- [x] Capa 5 · Agente de voz (ElevenLabs) — `/capa-5-voz`
- [x] Capa 6 · Tu video (HyperFrames) — extra
- [x] Pitch — `/pitch` (guion de 3 min en PITCH.md + 7 diapositivas con el dato del cerebro)

## Link publicado

https://solveat-next.vercel.app/

## Prompts

Cada idea pasa por `/coding-agent` y su prompt queda en la carpeta `prompts/`.

## Notas

- Capa 3: tablas `favoritas` y `menu_semana` en Supabase (user_id de WorkOS), con RLS activo y lectura solo desde el servidor.

- Pantalla principal: "Muéstrame lo que tienes en la nevera" (antes Food List; ingredientes → 3 recetas → paso a paso), con fotos reales y micrófono por voz (ElevenLabs).
- Micrófono por voz: clave de ElevenLabs puesta en Vercel (ELEVENLABS_API_KEY).

- Mejoras de diseño: animaciones (prompt 09), letra Fredoka + Nunito (prompt 10) y portada con vista previa del menú de la semana, lista de mercado y botón "Iniciar sesión" (prompt 11).
- Capa 4: PostHog (región US) cuenta visitas y clics, y los eventos recetas_buscadas, receta_abierta, modo_cocina_iniciado, receta_terminada y favorita_guardada. Variables NEXT_PUBLIC_POSTHOG_KEY y NEXT_PUBLIC_POSTHOG_HOST en Vercel. Sin datos personales ni grabación de pantalla.
- Recetario: 62 recetas (50 latinoamericanas virales) con país, descripción, filtro por tiempo y botón "Ver video" (Pro). Íconos propios en SVG (prompt 18).
- Capa 5: asistente de voz de ElevenLabs (agente agent_7001ma2dvf8veestk0abaspyje82) en todas las páginas, en ventanita en el celular. Base de conocimiento: agente-de-voz.md + agente-recetario.md. Con 4 herramientas del navegador maneja la página: poner_ingredientes, abrir_receta, empezar_a_cocinar y siguiente_paso (prompt 19). Evento asistente_accion en PostHog.
- Plan Pro funcional en modo prueba (prompt 20): tabla `planes` en Supabase (RLS, solo servidor), tarjeta de prueba 4242 que nunca se guarda ni se envía, bloqueos de menú, mercado y favoritas (máx. 2) para el Gratis, Ver video gratis para todos, y página /admin solo para la cuenta de ADMIN_EMAIL (variable en Vercel). Eventos plan_pro_activado y plan_pro_cancelado.
- Capa 6: video de presentación de 44 s con la voz de Gustove en video/renders/solveat-video.mp4 (problema real: no sabes qué cocinar, pides domicilio y la comida se daña; luego Gustove presenta SolvEat), hecho con HyperFrames y capturas reales.
