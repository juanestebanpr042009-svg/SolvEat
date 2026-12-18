## Prompt del coding agent · Video de presentación en la portada

**P · Persona:** Actúa como diseñador web de apps para jóvenes, que sabe poner videos livianos en páginas que se ven bien en celular.

**I · Instrucciones:**
1. Toma el video `video/renders/solveat-video.mp4` (44 s, con la voz de Gustove y los ingredientes animados). Pesa 16 MB, así que haz una copia más liviana (menos de 5 MB, misma resolución que se vea nítida en celular) y guárdala en `public/video/solveat.mp4`.
2. Saca una imagen del video (la nevera con los ingredientes felices) y guárdala como portada en `public/video/solveat-portada.jpg`, para que se vea antes de darle play.
3. En `src/app/page.tsx`, agrega una sección nueva justo después de la portada (`{/* Portada */}`) y antes de `{/* Menú de la semana y lista de mercado */}`, con:
   - Un título corto: "Mira SolvEat en 44 segundos".
   - El video con su imagen de portada, botones para reproducir y pausar, y sonido (que no arranque solo, la persona le da play).
   - Bordes redondeados y sombra suave, con los colores de la marca (naranja #FF7A00 y verde #2E9E5B).
4. Cuenta cuántas veces le dan play al video con `contar("video_portada_play")` (PostHog), sin mandar datos personales.

**D · Destinatario:** Jóvenes y familias que entran por primera vez a SolvEat y quieren entender rápido qué hace la app.

**L · Límites:**
- No cambies las demás secciones de la portada ni su orden (solo se agrega esta nueva).
- No cambies el video ni la carpeta `video/` del proyecto de HyperFrames: solo se copia una versión liviana a `public/video/`.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (el video ocupa todo el ancho en celular y no se sale de la pantalla).

**E · Estructura y cómo sabremos que quedó:**
- Al entrar a solveat-next.vercel.app, justo debajo del inicio, se ve "Mira SolvEat en 44 segundos" con el video y su imagen de portada.
- Al darle play se escucha a Gustove, y en el celular se ve completo.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
