import Link from "next/link";
import { Logo } from "@/components/Logo";
import { producto } from "@/content/producto";

export default function NoExiste() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center px-6 py-5">
        <Link href="/" aria-label="Volver al inicio">
          <Logo />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
        <p className="font-serif text-7xl font-bold" style={{ color: producto.colores.principal }}>
          404
        </p>
        <h1 className="font-serif text-3xl font-semibold">Esta página no existe</h1>
        <p className="text-muted">Pero tu nevera sí: vamos a ver qué puedes cocinar.</p>
        <Link
          href="/food-list"
          className="boton-vivo mt-2 rounded-full px-7 py-3.5 font-bold text-white"
          style={{ background: producto.colores.principal }}
        >
          {producto.botonCorto}
        </Link>
      </main>
      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 SolvEat</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
