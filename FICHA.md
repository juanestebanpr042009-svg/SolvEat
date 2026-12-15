# Ficha del producto: SolvEat

## La frase
SolvEat es una web que te dice qué cocinar con lo que ya tienes en la nevera, para cualquier persona que quiere comer rápido y rico sin saber mucho de cocina.

## El problema
Llega la hora de comer, la persona abre la nevera, ve ingredientes sueltos y no sabe qué preparar. Hoy termina pidiendo domicilio, comiendo lo mismo de siempre o buscando recetas en Google que piden cosas que no tiene.

## Para quién es
Para todo público: cualquier persona que quiere cocinar rápido y rico con lo que tiene en casa, aunque no sepa mucho de cocina.

## La acción principal (función estrella del MVP)
La persona escribe o toca los ingredientes que tiene → SolvEat busca en su recetario y muestra las 3 recetas que mejor encajan (con "Tienes 3 de 4 ingredientes · te falta: …") → elige una y sigue el paso a paso.

- Si un ingrediente no está en ninguna receta, se ignora y se busca con los demás.
- Si no encaja nada, sale un mensaje amable: "Ups, aún no tenemos recetas con eso 😅 Prueba agregando otro ingrediente".
- La lista de ingredientes para elegir sale del mismo recetario.

Funciones que acompañan la estrella:
- ⭐ **Favoritas:** guardar recetas con un corazón.
- 🧾 **Mi nevera:** el botón Guardar guarda la lista de ingredientes.
- 📅 **Armar mi semana:** menú de lunes a domingo con el recetario, usando tus ingredientes y sin repetir (se construye después de que funcione lo principal).
- 👨‍🍳 **Preparaciones especiales:** sección con recetas de más de 1 hora (ajiaco, lasaña, sancocho, torta…).

## Pantallas (del boceto)
1. Lo que ve alguien al entrar: "Welcome to SolvEat", la pregunta "¿Se te dificulta cocinar y quieres cocinar rápido y rico?", el botón principal y "Cómo funciona" en 3 pasos (pon tus ingredientes, elige la receta, sigue el paso a paso).
2. La acción principal: "Escribe tus ingredientes", campo para escribir, lista de ingredientes elegidos y botones Guardar y Generar.
3. Qué pasa después: 3 recetas con nombre y foto ("Elige una opción") y luego el paso a paso de la receta elegida.

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** cuenta el problema ("¿Se te dificulta cocinar?"), cómo funciona en 3 pasos y lleva a probar el buscador.
- **Cuentas (WorkOS):** sin cuenta se puede ver la landing y probar el buscador; con cuenta de Google se guardan favoritas, nevera y menú de la semana.
- **Datos (Supabase):** el recetario de 60 recetas (10 especiales), cada una con ingredientes, pasos y tiempo de preparación, visible para todos. Favoritas, nevera y menú de la semana: cada persona ve solo lo suyo.
- **Métricas (PostHog):** cuántas personas entran, cuántas buscan recetas y qué recetas abren más.
- **Agente de voz (ElevenLabs):** asistente que responde dudas sobre SolvEat (ver preguntas abajo).

## Marca
- Nombre: SolvEat
- Colores: principal #FF7A00 (naranja) · secundario #2E9E5B (verde)
- Estilo: moderno y amigable, bordes redondeados y emojis de comida

## Ruta por capas
- Capa 1 · Landing: landing de SolvEat con el problema, cómo funciona y botón para probar.
- Capa 2 · Cuentas: login con Google; sin cuenta se prueba el buscador.
- Tiempo de producto: buscador de recetas con datos de ejemplo (recetario armado con Claude), paso a paso, favoritas, nevera, preparaciones especiales y menú de la semana.
- Capa 3 · Datos: recetario, favoritas, nevera y menú de la semana en Supabase.
- Capa 4 · Métricas: entradas, búsquedas y recetas más abiertas.
- Capa 5 · Agente de voz: asistente que responde las 6 preguntas.

## Qué sigue (fuera del MVP)
1. 📸 Escanear la nevera con la cámara (Food Scan).
2. 🤖 Una IA que crea recetas nuevas o las busca en toda la web.
3. 🛒 Lista de compras con lo que te falta para una receta.
4. 👥 Que la gente suba y comparta sus propias recetas.

## Preguntas que responde el agente de voz
1. ¿Cómo funciona SolvEat?
2. ¿Qué hago si no me salen recetas con mis ingredientes?
3. ¿Cómo guardo mis recetas favoritas?
4. ¿Cómo armo mi menú de la semana?
5. ¿SolvEat es gratis?
6. ¿Qué puedo cocinar si solo tengo 10 minutos?
