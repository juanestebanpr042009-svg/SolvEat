// Puente entre el asistente de voz y la página.
// El asistente manda "órdenes" y la pantalla de recetas y el modo cocina las cumplen.
// También guardamos qué se está viendo, para que el asistente sepa en qué paso vas.

export type Orden =
  | { tipo: "ingredientes"; lista: string[]; noTenemos?: string[] }
  | { tipo: "receta"; id: string }
  | { tipo: "cocinar" }
  | { tipo: "siguiente" }
  | { tipo: "reloj"; accion: "iniciar" | "pausar" | "reiniciar" };

type Oyente = (orden: Orden) => void;

const oyentes = new Set<Oyente>();
// Órdenes que llegan cuando la pantalla de recetas todavía no está abierta
let pendientes: Orden[] = [];

export const enPantalla = {
  recetaId: null as string | null,
  cocinando: false,
  paso: 0,
  terminado: false,
  // Reloj del paso que se está viendo (null si el paso no tiene reloj)
  reloj: null as null | { minutos: number; corriendo: boolean; restanteMs: number },
};

// La pantalla se suscribe; devuelve la función para dejar de escuchar.
export function escucharAsistente(oyente: Oyente) {
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
  };
}

// Manda una orden. Si nadie escucha, queda guardada para cuando abra la pantalla.
export function enviarOrden(orden: Orden): boolean {
  if (oyentes.size === 0) {
    pendientes.push(orden);
    return false;
  }
  oyentes.forEach((o) => o(orden));
  return true;
}

// La pantalla de recetas recoge lo que quedó pendiente al abrirse.
export function tomarPendientes(): Orden[] {
  const lista = pendientes;
  pendientes = [];
  return lista;
}
