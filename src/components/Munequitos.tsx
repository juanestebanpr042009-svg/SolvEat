// Muñequitos originales de SolvEat: dibujos simples, redonditos y con caritas tiernas.
// Todos usan el mismo "lienzo" de 120 x 150 para que se vean parejos.

const TRAZO = "#2B2118";

type Props = { size?: number; className?: string };

// Ojitos de punto, cachetes rosados y sonrisa pequeña
function Cara({ x = 60, y = 70 }: { x?: number; y?: number }) {
  return (
    <g>
      <circle cx={x - 10} cy={y} r="3.4" fill={TRAZO} />
      <circle cx={x + 10} cy={y} r="3.4" fill={TRAZO} />
      <circle cx={x - 8.8} cy={y - 1.2} r="1" fill="#fff" />
      <circle cx={x + 11.2} cy={y - 1.2} r="1" fill="#fff" />
      <ellipse cx={x - 17} cy={y + 9} rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.75" />
      <ellipse cx={x + 17} cy={y + 9} rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.75" />
      <path
        d={`M${x - 6} ${y + 9} Q ${x} ${y + 15} ${x + 6} ${y + 9}`}
        fill="none"
        stroke={TRAZO}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </g>
  );
}

// Brazitos y piecitos de palito. El brazo izquierdo saluda.
function Palitos({
  hombroIzq,
  hombroDer,
  caderaY,
}: {
  hombroIzq: [number, number];
  hombroDer: [number, number];
  caderaY: number;
}) {
  const [ix, iy] = hombroIzq;
  const [dx, dy] = hombroDer;
  return (
    <g stroke={TRAZO} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <g className="saludo" style={{ transformOrigin: `${ix}px ${iy}px` }}>
        <path d={`M${ix} ${iy} L ${ix - 14} ${iy - 16}`} />
        <circle cx={ix - 16} cy={iy - 19} r="3.5" fill="#fff" />
      </g>
      <path d={`M${dx} ${dy} L ${dx + 13} ${dy + 14}`} />
      <path d={`M50 ${caderaY} L 47 136 L 40 138`} />
      <path d={`M70 ${caderaY} L 73 136 L 80 138`} />
    </g>
  );
}

function Lienzo({ size = 120, className = "", children, nombre }: Props & { children: React.ReactNode; nombre: string }) {
  return (
    <svg
      width={size}
      height={(size * 150) / 120}
      viewBox="0 0 120 150"
      className={className}
      role="img"
      aria-label={nombre}
    >
      {children}
    </svg>
  );
}

export function Huevito(props: Props) {
  return (
    <Lienzo {...props} nombre="Huevito de SolvEat">
      <Palitos hombroIzq={[28, 76]} hombroDer={[92, 80]} caderaY={116} />
      <path
        d="M60 22 C 86 22, 96 62, 94 84 C 92 106, 78 120, 60 120 C 42 120, 28 106, 26 84 C 24 62, 34 22, 60 22 Z"
        fill="#FFF6E4"
        stroke={TRAZO}
        strokeWidth="3"
      />
      <Cara x={60} y={78} />
    </Lienzo>
  );
}

export function Tomate(props: Props) {
  return (
    <Lienzo {...props} nombre="Tomate de SolvEat">
      <Palitos hombroIzq={[24, 76]} hombroDer={[96, 80]} caderaY={114} />
      <circle cx="60" cy="78" r="38" fill="#FF5A3C" stroke={TRAZO} strokeWidth="3" />
      <ellipse cx="44" cy="62" rx="7" ry="4" fill="#fff" opacity="0.5" transform="rotate(-30 44 62)" />
      <path
        d="M60 44 L 50 34 L 58 38 L 60 28 L 62 38 L 70 34 Z"
        fill="#2E9E5B"
        stroke={TRAZO}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M60 30 L 60 22" stroke={TRAZO} strokeWidth="3" strokeLinecap="round" />
      <Cara x={60} y={80} />
    </Lienzo>
  );
}

export function Arepa(props: Props) {
  return (
    <Lienzo {...props} nombre="Arepa de SolvEat">
      <Palitos hombroIzq={[20, 82]} hombroDer={[100, 86]} caderaY={112} />
      <ellipse cx="60" cy="84" rx="42" ry="30" fill="#F7D589" stroke={TRAZO} strokeWidth="3" />
      <g stroke="#C98B2E" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M34 70 l 6 -4" />
        <path d="M80 68 l 6 4" />
        <path d="M30 98 l 7 2" />
        <path d="M84 100 l 6 -3" />
      </g>
      <Cara x={60} y={84} />
    </Lienzo>
  );
}

export function Aguacate(props: Props) {
  return (
    <Lienzo {...props} nombre="Aguacate de SolvEat">
      <Palitos hombroIzq={[26, 84]} hombroDer={[94, 88]} caderaY={118} />
      <path
        d="M60 18 C 76 18, 80 40, 88 58 C 98 78, 98 120, 60 122 C 22 120, 22 78, 32 58 C 40 40, 44 18, 60 18 Z"
        fill="#7CB342"
        stroke={TRAZO}
        strokeWidth="3"
      />
      <path
        d="M60 30 C 72 30, 74 48, 80 62 C 88 80, 88 110, 60 112 C 32 110, 32 80, 40 62 C 46 48, 48 30, 60 30 Z"
        fill="#E8F1A6"
      />
      <circle cx="60" cy="92" r="14" fill="#A0663A" stroke={TRAZO} strokeWidth="2.5" />
      <Cara x={60} y={62} />
    </Lienzo>
  );
}
