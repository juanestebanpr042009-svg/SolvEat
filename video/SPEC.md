GOAL:    que quien lo vea piense "eso me pasa a mí" y quiera abrir solveat-next.vercel.app.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps, sin sonido (la música de HyperFrames es de pago).
TIME:    68 s x 30 = 2040 cuadros.
LOOK:    fondo crema cálido #FFF8F0 con dos manchas suaves (naranja #FF7A00 al 10 %, verde #2E9E5B al 10 %),
         como la portada real. Tinta #1C1917. Naranja #FF7A00 = acento de acción; verde #2E9E5B = "lo tienes".
         Títulos Fredoka 600, 96-120 px, -2 % de tracking; texto Nunito 700, 40-48 px.
         Material: capturas reales de SolvEat dentro de una ventana blanca de 28 px de radio,
         sombra 0 30px 80px rgba(28,25,23,.18). Gustove es el dibujo real de public/gustove.svg.
OBJECTS: nevera (puerta blanca con manija, interior iluminado), reloj "7:00 p. m.", chips de ingredientes
         iguales a los de la app, Gustove, logo de la sartén, capturas reales.
MOTION:  entrar: power3.out 0.6 s; rebote de Gustove: back.out(1.8) 0.7 s; cámara sobre capturas: sine.inOut;
         salir: power2.in 0.4 s. Escalonado de chips 0.25 s.
SHOTS:
  1  0-9 s    Hook. La nevera se abre; "7:00 p. m." y luego "¿Y ahora qué cocino?". Salen 3 chips sueltos (Huevo, Tomate, Cebolla).
  2  9-17 s   Gustove salta adentro y dice en un globo: "¡Tranquilo! Yo te ayudo." Entra el logo SolvEat y la frase.
  3  17-25 s  La portada real llega en su ventana y la cámara empuja hacia el botón "Muéstrame lo que tienes en la nevera".
  4  25-39 s  "Dile a Gustove qué tienes": la lista "Tu nevera" real crece; luego las 3 recetas reales y empuje a las tarjetas.
  5  39-51 s  La receta real (Huevos pericos) y el modo cocina con el reloj. "Paso a paso, con reloj."
  6  51-61 s  Mi semana y la lista de compras (capturas de la persona). "Tu semana y tu mercado, solitos."
  7  61-68 s  Cierre: Gustove + logo + "Abre tu nevera, nosotros ponemos la receta." + solveat-next.vercel.app.
BANNED:  fondo oscuro, brillos, degradados morados, pantallas inventadas, texto que se mueve mientras se lee,
         nombre o correo de la persona.
QA:      4 s (pregunta legible), 12 s (Gustove + globo), 21 s (portada), 30 s (Tu nevera), 36 s (recetas),
         46 s (reloj), 56 s (semana + compras), 66 s (cierre con link).
