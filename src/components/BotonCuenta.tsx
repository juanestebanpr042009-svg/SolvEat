import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";

// Arriba a la derecha: "Iniciar sesión" si no hay sesión, o tu nombre si ya entraste.
// Mientras el portero revisa, se ve un espacio gris del mismo tamaño.
export function BotonCuenta() {
  return (
    <Suspense fallback={<span className="block h-9 w-32 animate-pulse rounded-full bg-stone-100" />}>
      <EstadoCuenta />
    </Suspense>
  );
}

async function EstadoCuenta() {
  await connection(); // se revisa en cada visita, no al publicar
  const { user } = await withAuth();

  if (!user) {
    return (
      // <a> normal (no Link) para que el navegador vaya directo al portero.
      <a
        href="/entrar"
        className="whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold text-white boton-vivo"
        style={{ background: producto.colores.principal }}
      >
        Iniciar sesión
      </a>
    );
  }

  const nombre = user.firstName || user.email.split("@")[0];
  return (
    <Link
      href="/mi-cuenta"
      // ph-no-capture: PostHog no anota este botón, porque muestra el nombre de la persona.
      className="ph-no-capture flex items-center gap-2 rounded-full border border-border py-1.5 pl-1.5 pr-4 text-sm font-medium transition hover:bg-stone-50"
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
        style={{ background: producto.colores.secundario }}
      >
        {nombre.charAt(0).toUpperCase()}
      </span>
      {nombre}
    </Link>
  );
}
