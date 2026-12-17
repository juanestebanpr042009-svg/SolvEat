import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import type { Metadata } from "next";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { Logo } from "@/components/Logo";
import { BotonCuenta } from "@/components/BotonCuenta";
import { producto } from "@/content/producto";
import { idsFavoritas, leerMenu } from "@/lib/lecturas";
import { esPro } from "@/lib/planes";
import { BloqueoPro } from "@/components/BloqueoPro";
import { Semana } from "./Semana";
import type { Menu } from "./semana";
import { Icono } from "@/components/Iconos";

export const metadata: Metadata = {
  title: "Mi semana · SolvEat",
};

export default function MiSemanaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Volver al inicio">
          <Logo />
        </Link>
        <BotonCuenta />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-10">
        <section className="flex flex-col gap-3">
          <Link href="/mi-cuenta" className="text-sm font-medium text-muted hover:underline">
            ← Mi cuenta
          </Link>
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: producto.colores.principal }}>
            Mi menú de la semana
          </p>
          <h1 className="font-serif text-4xl font-semibold md:text-5xl">Organiza tu semana{" "}
            <Icono nombre="calendario" style={{ color: "#FF7A00" }} className="inline h-9 w-9 align-[-4px] md:h-11 md:w-11" />
          </h1>
          <p className="max-w-2xl text-lg text-muted">
            Escoge qué vas a almorzar y cenar cada día. Tu lista de compras se arma sola.
          </p>
        </section>

        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-stone-100" />}>
          <MenuDeLaSemana />
        </Suspense>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 SolvEat</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}

async function MenuDeLaSemana() {
  await connection(); // se revisa en cada visita
  // Solo entra quien inició sesión; si no, el portero lo manda a entrar.
  const { user } = await withAuth({ ensureSignedIn: true });
  if (!(await esPro(user))) return <BloqueoPro que="tu menú de la semana y tu lista de mercado" />;

  let menu: Menu = {};
  let favoritas: string[] = [];
  try {
    [menu, favoritas] = await Promise.all([leerMenu(user.id), idsFavoritas(user.id)]);
  } catch {
    return (
      <p className="rounded-2xl border border-border bg-card p-6 text-muted">
        No pudimos cargar tu menú 😅 Intenta en un momento.
      </p>
    );
  }
  return <Semana menuInicial={menu} favoritas={favoritas} />;
}
