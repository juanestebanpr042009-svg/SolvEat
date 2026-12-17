// Contenido de la landing de SolvEat (sale de FICHA.md).
// Puedes pedirle cambios con tus palabras: "cambia el eslogan", "agrega un paso".

export const producto = {
  nombre: "SolvEat",
  // Mini texto: en qué se basa la web
  miniTexto: "Te decimos qué cocinar con lo que ya tienes en la nevera.",
  // Mini eslogan
  eslogan: "Abre tu nevera, nosotros ponemos la receta.",
  botonPrincipal: "Muéstrame lo que tienes en la nevera",
  botonCorto: "Mi nevera",
  pasos: [
    { icono: "zanahoria" as const, titulo: "Pon tus ingredientes", texto: "Escribe lo que tienes en la nevera." },
    { icono: "libro" as const, titulo: "Elige tu receta", texto: "Te mostramos las 3 que mejor encajan." },
    { icono: "gorro" as const, titulo: "Sigue el paso a paso", texto: "Cocina fácil, rápido y rico." },
  ],
  beneficios: [
    { icono: "reloj" as const, titulo: "Rápido", texto: "Recetas desde 25 minutos, con el paso a paso." },
    { icono: "reciclar" as const, titulo: "Sin desperdicio", texto: "Usas lo que ya tienes en casa." },
    { icono: "sonrisa" as const, titulo: "Fácil para todos", texto: "No necesitas saber de cocina." },
  ],
  // Asistente de voz en ElevenLabs (id público del agente)
  nombreAsistente: "Gustove",
  agenteVoz: "agent_7001ma2dvf8veestk0abaspyje82",
  colores: {
    principal: "#FF7A00", // naranja
    secundario: "#2E9E5B", // verde
  },
};
