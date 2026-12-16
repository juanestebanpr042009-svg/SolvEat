import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import type { Metadata } from "next";
import { withAuth, signOut } from "@workos-inc/authkit-nextjs";
import { Logo } from "@/components/Logo";
import { producto } from "@/content/producto";
import { recetas } from "@/content/ejemplo";
import { FotoReceta } from "@/components/FotoReceta";
import { idsFavoritas, cambiarFavorita } from "@/app/favoritas/acciones";

export const metadata: Metadata = {
  title: "Mi cuenta · SolvEat",
};

const proximamente = [
  { icono: "📅", titulo: "Mi menú de la semana", texto: "Arma qué vas a cocinar de lunes a domingo y saca tu lista de compras.", href: "/mi-semana" },
  { icono: "🧊", titulo: "Mi nevera", texto: "Deja guardado lo que tienes para no escribirlo cada vez." },
];

export default function MiCuentaPage() {

  async function salir() {
    "use server";
    await signOut();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Volver al inicio">
          <Logo />
        </Link>
        <form action={salir}>
          <button
            type="submit"
            className="rounded-full border border-border px-5 py-2 text-sm font-medium transition hover:bg-stone-50"
          >
            Salir
          </button>
        </form>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-12">
        <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl bg-stone-100" />}>
          <Saludo />
        </Suspense>

        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-stone-100" />}>
          <MisFavoritas />
        </Suspense>

        <section className="grid gap-4 sm:grid-cols-2">
          {proximamente.map((item) => (
            <div key={item.titulo} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
              <span className="text-2xl">{item.icono}</span>
              <h2 className="font-semibold">{item.titulo}</h2>
              <p className="text-sm text-muted">{item.texto}</p>
              {item.href ? (
                <Link
                  href={item.href}
                  className="mt-auto self-start rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  style={{ background: producto.colores.secundario }}
                >
                  Abrir →
                </Link>
              ) : (
                <span className="mt-auto self-start rounded-full bg-stone-200/70 px-3 py-1 text-xs font-medium text-muted">
                  Muy pronto
                </span>
              )}
            </div>
          ))}
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 SolvEat</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}

async function Saludo() {
  await connection(); // se revisa en cada visita, no al publicar
  // Solo entra quien inició sesión; si no, el portero lo manda a entrar.
  const { user } = await withAuth({ ensureSignedIn: true });
  const nombre = user.firstName || user.email.split("@")[0];
  const { principal } = producto.colores;

  return (
    <section className="flex flex-col gap-3">
      <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: principal }}>
        Mi cuenta
      </p>
      <h1 className="font-serif text-4xl font-semibold md:text-5xl">Hola, {nombre} 👋</h1>
      <p className="text-lg text-muted">Qué bueno tenerte en la cocina. ¿Qué preparamos hoy?</p>
      <Link
        href="/food-list"
        className="mt-3 self-start rounded-full px-8 py-3.5 font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.3)] transition hover:opacity-90"
        style={{ background: principal }}
      >
        {producto.botonPrincipal}
      </Link>
    </section>
  );
}

async function MisFavoritas() {
  await connection();
  const { user } = await withAuth({ ensureSignedIn: true });
  const { principal } = producto.colores;

  let ids: string[] = [];
  let fallo = false;
  try {
    ids = await idsFavoritas(user.id);
  } catch {
    fallo = true;
  }
  const mias = ids.map((id) => recetas.find((r) => r.id === id)!).filter(Boolean);

  async function quitar(formData: FormData) {
    "use server";
    await cambiarFavorita(String(formData.get("receta")), false);
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-serif text-2xl font-semibold">❤️ Mis favoritas</h2>
      {fallo ? (
        <p className="rounded-2xl border border-border bg-card p-5 text-muted">No pudimos cargar tus favoritas 😅 Intenta en un momento.</p>
      ) : mias.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-border bg-card p-6">
          <p className="text-muted">Aún no tienes favoritas. Abre una receta y toca 🤍 Guardar en favoritas.</p>
          <Link href="/food-list" className="text-sm font-semibold" style={{ color: principal }}>
            Buscar recetas →
          </Link>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {mias.map((r) => (
            <li key={r.id} className="flex overflow-hidden rounded-2xl border border-border bg-white">
              <Link href={`/food-list?receta=${r.id}`} className="flex flex-1 items-center gap-4 p-3 transition hover:bg-stone-50">
                <FotoReceta receta={r} className="h-20 w-24 shrink-0 rounded-xl" sizes="96px" />
                <span className="flex flex-col gap-1">
                  <span className="font-semibold leading-tight">{r.nombre}</span>
                  <span className="text-sm text-muted">⏱️ {r.tiempoMin} min · {r.dificultad}</span>
                </span>
              </Link>
              <form action={quitar} className="flex items-center pr-3">
                <input type="hidden" name="receta" value={r.id} />
                <button
                  type="submit"
                  aria-label={`Quitar ${r.nombre} de favoritas`}
                  className="rounded-full px-3 py-2 text-sm text-muted transition hover:bg-stone-100"
                >
                  Quitar
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
