import { producto } from "@/content/producto";

// Logo de SolvEat: una sartén con una hojita + el nombre en naranja y verde.
export function IconoLogo({ size = 40 }: { size?: number }) {
  const { principal, secundario } = producto.colores;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="28" cy="36" r="20" fill={principal} stroke="#2B2118" strokeWidth="3" />
      <circle cx="28" cy="36" r="13" fill="#FFF3D6" />
      <circle cx="28" cy="37" r="5.5" fill="#FFC531" />
      <path d="M45 30 L61 22" stroke="#2B2118" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M30 10 C 34 2, 46 2, 48 8 C 42 8, 36 10, 30 16 Z"
        fill={secundario}
        stroke="#2B2118"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ grande = false }: { grande?: boolean }) {
  const { principal, secundario } = producto.colores;
  return (
    <span className="inline-flex items-center gap-2">
      <IconoLogo size={grande ? 64 : 36} />
      <span className={`${grande ? "text-5xl md:text-6xl" : "text-2xl"} font-serif font-bold tracking-tight`}>
        <span style={{ color: principal }}>Solv</span>
        <span style={{ color: secundario }}>Eat</span>
      </span>
    </span>
  );
}
