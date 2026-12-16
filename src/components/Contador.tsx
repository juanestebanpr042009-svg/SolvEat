"use client";

import { useEffect, useState } from "react";

// Número que cuenta desde 0 hasta el valor al aparecer.
export function Contador({ valor, duracion = 900 }: { valor: number; duracion?: number }) {
  const [actual, setActual] = useState(0);

  useEffect(() => {
    if (valor === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActual(valor); // eslint-disable-line react-hooks/set-state-in-effect
      return;
    }
    let cuadro = 0;
    const inicio = performance.now();
    const paso = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / duracion);
      setActual(Math.round(valor * (1 - Math.pow(1 - t, 3))));
      if (t < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [valor, duracion]);

  return <span className="tabular-nums">{actual}</span>;
}
