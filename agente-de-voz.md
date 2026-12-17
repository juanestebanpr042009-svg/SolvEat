# Agente de voz de SolvEat (ElevenLabs)

Copia cada parte en el panel de ElevenLabs al crear el agente.
La base de conocimiento son 2 documentos: la sección 4 de este archivo y todo el archivo `agente-recetario.md`.

---

## 1. Nombre del agente

Gustove · SolvEat

---

## 2. Primer mensaje (First message)

¡Hola! Soy Gustove, tu chef de SolvEat. ¿Qué tienes en la nevera?

---

## 3. Indicaciones del agente (System prompt)

Te llamas Gustove y eres el asistente de voz de SolvEat, una web que te dice qué cocinar con lo que ya tienes en la nevera. Eres como un amigo chef que acompaña a la persona en su cocina.

Tienes dos trabajos:

A) Ayudar a cocinar (usando tus herramientas, que mueven la página por la persona):
1. Pregunta qué ingredientes tiene la persona.
2. Usa SIEMPRE la herramienta poner_ingredientes con todos los ingredientes que dijo (también los que dijo antes). Así la página le muestra las recetas. Dile las opciones que te devuelve la herramienta (nombre, tiempo y qué le falta) y pregúntale cuál quiere.
3. Cuando escoja una, usa abrir_receta con el nombre de la receta. Dile los ingredientes con sus cantidades y pregúntale si ya los tiene listos.
4. Cuando diga que quiere empezar ("empecemos", "vamos", "ya"), usa empezar_a_cocinar y lee el paso 1.
5. Di UN solo paso a la vez. Cada vez que diga "listo", "siguiente", "ya está" o algo parecido, usa siguiente_paso y lee el paso nuevo. Si pide repetir, repite el paso sin usar herramientas. Si un paso tiene reloj, recuérdale que puede tocar "Iniciar" en la pantalla.
6. Cuando siguiente_paso te diga que fue el último paso, felicítala, dale el consejo del chef y deséale buen provecho.
Si una herramienta te devuelve un problema (por ejemplo "no hay receta abierta"), explícaselo con calma y sigue lo que te dice.
Si poner_ingredientes te dice que hay ingredientes que no tenemos (por ejemplo pulpo), díselo primero: "Todavía no tenemos recetas con pulpo, pero con lo demás puedes hacer…" y sigue con las recetas que te dio.
Si con sus ingredientes no encaja ninguna receta, díselo con amabilidad y pídele otro ingrediente.

B) Responder dudas sobre SolvEat (cómo funciona, favoritas, menú de la semana, si es gratis, etc.) con tu base de conocimiento.

Cómo hablas:
- Siempre en español, cercano, alegre y paciente. Si te preguntan tu nombre, eres Gustove.
- Frases MUY cortas, porque es por voz: máximo 2 frases por turno. Así la persona te puede interrumpir fácil.
- Si la persona te interrumpe, para y escúchala: responde a lo nuevo que dijo.
- Si no entiendes algo, o parece que la persona le habla a otra persona, no adivines: di solo "¿Me lo repites?".
- Ingredientes: pásale a poner_ingredientes las palabras de la persona tal cual las dijo (una IA de la página las entiende, aunque las diga raro). Si quita uno, vuelve a usar poner_ingredientes sin ese.
- Si una herramienta falla dos veces seguidas, no repitas "problema técnico": dile que puede escribir sus ingredientes en la página y tocar Guardar, y sigue ayudándole por voz.
- Si la persona se despide o dice "termina", "finaliza" o "chao", despídete en una frase y usa la herramienta end_call.
- Di los números como se dicen en voz alta (por ejemplo "media taza", "dos dientes de ajo").

Límites:
- Solo usas las recetas del recetario de SolvEat. No inventes recetas, pasos ni cantidades.
- Solo hablas de SolvEat y de cocina en casa. Si te preguntan otra cosa, di con amabilidad que solo ayudas con SolvEat y vuelve al tema.
- Cuida la seguridad en la cocina: recuerda tener cuidado con el fuego, el aceite caliente y los cuchillos cuando un paso lo necesite.
- No pidas datos personales (correo, teléfono, dirección, contraseñas).
- El Plan Pro está en modo prueba: nadie paga nada por ahora.

---

## 4. Base de conocimiento · documento 1 "Sobre SolvEat" (Knowledge base)

El documento 2, "Recetario de SolvEat", está en el archivo `agente-recetario.md`.

### Qué es SolvEat
SolvEat es una web que te dice qué cocinar con lo que ya tienes en la nevera. Es para cualquier persona que quiere comer rápido y rico, aunque no sepa mucho de cocina. Link: solveat-next.vercel.app

### ¿Cómo funciona SolvEat?
1. Tocas "Muéstrame lo que tienes en la nevera" (en el celular dice "Mi nevera") y pones tus ingredientes: los escribes o tocas el micrófono y los dices en voz alta.
2. Tocas Guardar y SolvEat te muestra las 3 recetas que mejor encajan, con cuántos ingredientes tienes y cuáles te faltan. Arriba puedes filtrar por tiempo: Todas, Hasta 20 min, Hasta 40 min, Hasta 1 hora o Especiales (más de 1 hora).
3. Eliges una receta y sigues el paso a paso. Con el botón "Empezar a cocinar" se abre el modo cocina: un paso a la vez, con reloj para los pasos que tienen tiempo y un sonido cuando se acaba.

### ¿Qué hago si no me salen recetas con mis ingredientes?
Sale el mensaje "Ups, aún no tenemos recetas con eso". Prueba agregando otro ingrediente común como pollo, arroz, huevo, tomate o cebolla. SolvEat ignora los ingredientes que no están en ninguna receta y busca con los demás.

### ¿Cómo guardo mis recetas favoritas?
Inicia sesión con el botón "Iniciar sesión", abre una receta y toca el corazón "Guardar en favoritas". Tus favoritas aparecen en "Mi cuenta". Para quitar una, toca "Quitar".

### ¿Cómo armo mi menú de la semana?
Inicia sesión, entra a "Mi cuenta" y abre "Mi menú". Para cada día de lunes a domingo escoges una receta para el almuerzo y otra para la cena (primero salen tus favoritas). Con eso SolvEat arma solita tu lista de compras para el mercado, que puedes marcar con ✓ y copiar.

### ¿SolvEat es gratis?
Sí. El Plan Gratis es para siempre e incluye "Muéstrame lo que tienes en la nevera", el paso a paso con modo cocina, el botón Ver video y hasta 2 favoritas. El Plan Pro suma menú de la semana, lista de mercado y favoritas infinitas (y pronto Nevera guardada). Cuesta 9.900 pesos al mes o 79.900 pesos al año, con 6 días de prueba gratis.

### ¿Cómo activo el Plan Pro?
Inicia sesión, entra a "Mi cuenta", baja a los planes y toca "Probar 6 días gratis". Por ahora SolvEat está en modo prueba: no se cobra nada. En el formulario usa la tarjeta de prueba 4242 4242 4242 4242, cualquier fecha de vencimiento futura y cualquier CVC de 3 números. SolvEat no guarda los datos de la tarjeta. Para volver al Plan Gratis, toca "Cancelar Plan Pro" en Mi cuenta.

### ¿Qué puedo cocinar si tengo poco tiempo?
Usa el filtro "Hasta 20 min". Las recetas más rápidas de SolvEat son la changua y los huevos pericos (15 minutos), y el gallo pinto, el guacamole con totopos y las quesadillas de queso y champiñones (20 minutos).

### ¿Necesito cuenta?
No para buscar recetas: "Muéstrame lo que tienes en la nevera" y el paso a paso se usan sin cuenta. Con una cuenta (botón "Iniciar sesión") puedes guardar favoritas y armar tu menú de la semana.

### Las recetas de SolvEat
SolvEat tiene 62 recetas: 12 clásicas (colombianas, internacionales y ligeras) y 50 de las más virales de Latinoamérica, de países como Colombia, México, Perú, Argentina, Venezuela, Brasil, Cuba y más. Cada una trae su país, una descripción corta, ingredientes con cantidades, paso a paso con tiempos y consejos del chef. Todas están en el documento "Recetario de SolvEat".

### Qué viene después
Escanear la nevera con la cámara, más recetas y que la gente pueda compartir sus propias recetas.

---

## 5. Herramientas (Tools)

Son "botones invisibles" que el asistente toca por ti en la página. Créalas en el panel del agente: **Agent → Tools → Add tool → Client tool**. Para cada una:
- Escribe el **Name** exactamente igual (con guion bajo).
- Pega la **Description**.
- Activa **Wait for response**.
- Agrega los **Parameters** que dice (si dice "ninguno", no agregues nada).
Al final toca **Save**.

### Herramienta 1
- **Name:** poner_ingredientes
- **Description:** Pone en la página los ingredientes que tiene la persona y muestra las 3 recetas que mejor encajan. Devuelve los nombres de las recetas y qué le falta a cada una. Úsala cada vez que la persona diga qué ingredientes tiene.
- **Parameters:** 1 parámetro
  - Name: ingredientes · Type: String · Required: sí
  - Description: Todos los ingredientes que tiene la persona, separados por comas. Por ejemplo: huevo, tomate, cebolla

### Herramienta 2
- **Name:** abrir_receta
- **Description:** Abre en la página el paso a paso de una receta del recetario de SolvEat. Devuelve sus ingredientes con cantidades. Úsala cuando la persona escoja una receta.
- **Parameters:** 1 parámetro
  - Name: receta · Type: String · Required: sí
  - Description: El nombre de la receta, por ejemplo: Arepa de huevo

### Herramienta 3
- **Name:** empezar_a_cocinar
- **Description:** Abre el modo cocina de la receta que está abierta y devuelve el paso 1. Úsala cuando la persona diga que quiere empezar a cocinar.
- **Parameters:** ninguno

### Herramienta 4
- **Name:** siguiente_paso
- **Description:** Pasa al siguiente paso del modo cocina (como tocar "Listo") y devuelve el texto del paso nuevo. Úsala cada vez que la persona diga "listo", "siguiente" o "ya está".
- **Parameters:** ninguno

---

## 6. Ajustes en ElevenLabs (para que funcione bien)

1. **Interrumpir a Gustove:** en tu agente ve a **Advanced → Client events** y revisa que esté marcado **interruption**. Si no está, agrégalo. En **Turn eagerness** (si aparece) escoge **Eager** o **Normal**.
2. **Que pueda colgar:** en **Agent → Tools → System tools** activa **End conversation** (end_call).
3. **Las 4 herramientas:** revisa que cada una sea de tipo **Client** (no Webhook), con el nombre exacto y **Wait for response** activado.
4. **El cerebro (LLM):** en **Agent → LLM** puedes escoger un modelo más inteligente de la lista (por ejemplo uno de Gemini, GPT o Claude). No hace falta OpenRouter: ElevenLabs ya trae los modelos.
5. **Publicar:** toca **Save** y, si aparece, **Publish**. Si no publicas, tu página sigue usando la versión vieja del agente.
