import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import type { Metadata } from "next";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { Logo } from "@/components/Logo";
import { BotonCuenta } from "@/components/BotonCuenta";
import { producto } from "@/content/producto";
import { leerMenu } from "@/lib/lecturas";
import { esPro } from "@/lib/planes";
import { BloqueoPro } from "@/components/BloqueoPro";
import { ListaCompras } from "../Semana";
import { Icono } from "@/components/Iconos";

export const metadata: Metadata = {
  title: "Lista de compras · SolvEat",
};

export default function ComprasPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Volver al inicio">
          <Logo />
        </Link>
        <BotonCuenta />
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-10">
        <section className="flex flex-col gap-3">
          <Link href="/mi-semana" className="text-sm font-medium text-muted hover:underline">
            ← Mi menú de la semana
          </Link>
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: producto.colores.principal }}>
            Para el mercado
          </p>
          <h1 className="font-serif text-4xl font-semibold md:text-5xl">Tu lista de compras{" "}
            <Icono nombre="carrito" style={{ color: "#FF7A00" }} className="inline h-9 w-9 align-[-4px] md:h-11 md:w-11" />
          </h1>
          <p className="text-lg text-muted">Todo lo que necesitas para tu semana. Marca lo que ya echaste al carrito.</p>
        </section>

        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-stone-100" />}>
          <Lista />
        </Suspense>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 SolvEat</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}

async function Lista() {
  await connection(); // se revisa en cada visita
  const { user } = await withAuth({ ensureSignedIn: true });
  if (!(await esPro(user))) return <BloqueoPro que="tu lista de mercado y tu menú de la semana" />;
  try {
    return <ListaCompras menu={await leerMenu(user.id)} />;
  } catch {
    return (
      <p className="rounded-2xl border border-border bg-card p-6 text-muted">
        No pudimos cargar tu lista 😅 Intenta en un momento.
      </p>
    );
  }
}
