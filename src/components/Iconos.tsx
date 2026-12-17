// Íconos propios de SolvEat: líneas redondeadas y gruesas.
// Toman el color del texto (currentColor), así se pintan con los colores de la marca.
import type { CSSProperties, ReactNode } from "react";

const TRAZOS = {
  // El ícono estrella: solo el gorrito de chef
  gorro: (
    <g fill="currentColor" stroke="none">
      <circle cx="7.4" cy="10" r="3.9" />
      <circle cx="12" cy="7.2" r="4.6" />
      <circle cx="16.6" cy="10" r="3.9" />
      <rect x="7.2" y="10" width="9.6" height="6.8" rx="1" />
      <rect x="7.2" y="18.2" width="9.6" height="3.3" rx="1.3" />
    </g>
  ),
  sarten: (
    <>
      <circle cx="10" cy="13" r="6.5" />
      <path d="M14.8 8.6 20.5 3" />
      <circle cx="10" cy="13" r="2" fill="currentColor" stroke="none" />
    </>
  ),
  lupa: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  corazon: <path d="M12 20.5S3.5 15.4 3.5 9.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 8.5 2.1c0 6.2-8.5 11.3-8.5 11.3z" />,
  "corazon-lleno": (
    <path
      d="M12 20.5S3.5 15.4 3.5 9.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 8.5 2.1c0 6.2-8.5 11.3-8.5 11.3z"
      fill="currentColor"
    />
  ),
  carrito: (
    <>
      <path d="M2.5 3.5h2.6l2.4 11.5h10.3l2.4-8H6" />
      <circle cx="9" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  calendario: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <circle cx="8.5" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14.5" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  microfono: (
    <>
      <rect x="9" y="2.8" width="6" height="11.4" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 10v3.5l2.5 2M10 2.8h4M19 5.5l1.2-1.2" />
    </>
  ),
  play: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="3.5" />
      <path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor" />
    </>
  ),
  "play-solo": <path d="M8 5.5v13l10-6.5z" fill="currentColor" />,
  pausa: <path d="M9 6v12M15 6v12" />,
  reiniciar: (
    <>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5" />
      <path d="M4.5 3.5v4h4" />
    </>
  ),
  destello: (
    <>
      <path d="M11 3.5c.6 4.3 2.6 6.3 6.9 6.9-4.3.6-6.3 2.6-6.9 6.9-.6-4.3-2.6-6.3-6.9-6.9 4.3-.6 6.3-2.6 6.9-6.9z" fill="currentColor" />
      <path d="M18.5 15.5c.3 1.7 1 2.4 2.7 2.7-1.7.3-2.4 1-2.7 2.7-.3-1.7-1-2.4-2.7-2.7 1.7-.3 2.4-1 2.7-2.7z" fill="currentColor" />
    </>
  ),
  hoja: (
    <>
      <path d="M5 19.5c-.5-8.5 5-14 15-15 0 10-5.5 15.5-15 15z" />
      <path d="M5 19.5c3-4.5 6-7.5 10-10" />
    </>
  ),
  nevera: (
    <>
      <rect x="5.5" y="2.5" width="13" height="19" rx="3" />
      <path d="M5.5 9.5h13M9 5.3v1.6M9 12.5v3.5" />
    </>
  ),
  check: <path d="m4.8 12.6 4.6 4.6 9.8-10" />,
  "check-lleno": (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.5" fill="currentColor" />
      <path d="m7.5 12.3 3 3 6-6.3" stroke="#fff" />
    </>
  ),
  vacio: <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="5" />,
  candado: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.8" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.6" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  cerrar: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  rayo: <path d="M13.5 2.5 5 13.5h6.5l-1 8 8.5-11h-6.5z" fill="currentColor" />,
  estrella: (
    <path
      d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"
      fill="currentColor"
    />
  ),
  plato: (
    <>
      <path d="M3 17.5h18" />
      <path d="M5 17.5a7 7 0 0 1 14 0" />
      <path d="M12 8.5V10.5" />
      <circle cx="12" cy="7.2" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  zanahoria: (
    <>
      <path d="M15.5 8.5 4 20c5-1.3 9.3-4 12.3-7.3a3 3 0 0 0-.8-4.2z" />
      <path d="M15.5 8.5 18 4M15.5 8.5l4.5-1.5M15.5 8.5l1-4.5" />
    </>
  ),
  libro: (
    <>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v14c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5z" />
      <path d="M12 6.5v14" />
    </>
  ),
  reciclar: (
    <>
      <path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1" />
      <path d="M17.8 3v4h-4M6.2 21v-4h4" />
    </>
  ),
  sonrisa: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4" />
      <circle cx="9" cy="9.8" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9.8" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  sol: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  luna: <path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.3 6.3 0 0 0 10 10z" />,
  cohete: (
    <>
      <path d="M12 2.8c3 2 4.5 5.2 4.5 9.2l-1.8 3.3H9.3L7.5 12c0-4 1.5-7.2 4.5-9.2z" />
      <circle cx="12" cy="9.5" r="1.6" />
      <path d="M7.6 11.5 5 15l3 1.2M16.4 11.5 19 15l-3 1.2M10.5 18.5 12 21.5l1.5-3" />
    </>
  ),
  portapapeles: (
    <>
      <rect x="5" y="4.5" width="14" height="17" rx="2.8" />
      <rect x="9" y="2.5" width="6" height="4" rx="1.5" />
      <path d="M9 12h6M9 16h4" />
    </>
  ),
  canasta: (
    <>
      <path d="M3 10h18l-2.2 9.5H5.2z" />
      <path d="M7.5 10 11 3.8M16.5 10 13 3.8M9 13.5v3M12 13.5v3M15 13.5v3" />
    </>
  ),
  cargando: <path d="M7 3h10M7 21h10M8 3v2.5a4 4 0 0 0 8 0V3M8 21v-2.5a4 4 0 0 1 8 0V21" />,
  rayas: <path d="M5 7h14M5 12h14M5 17h9" />,
} satisfies Record<string, ReactNode>;

export type NombreIcono = keyof typeof TRAZOS;

export function Icono({
  nombre,
  className = "h-5 w-5",
  style,
  titulo,
}: {
  nombre: NombreIcono;
  className?: string;
  style?: CSSProperties;
  titulo?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${className}`}
      style={style}
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      {TRAZOS[nombre]}
    </svg>
  );
}
