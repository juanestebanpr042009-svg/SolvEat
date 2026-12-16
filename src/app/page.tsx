import Link from "next/link";
import { producto } from "@/content/producto";
import { recetas } from "@/content/ejemplo";
import { Logo } from "@/components/Logo";
import { FotoReceta } from "@/components/FotoReceta";
import { BotonCuenta } from "@/components/BotonCuenta";

const receta = (id: string) => recetas.find((r) => r.id === id)!;

export default function Home() {
  const { principal, secundario } = producto.colores;
  const [grande, arriba, abajo] = [receta("bandeja-paisa"), receta("pasta-carbonara"), receta("shakshuka")];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-3">
          <a
            href="#como-funciona"
            className="hidden rounded-full border border-border px-5 py-2 text-sm font-medium transition hover:bg-stone-50 sm:block"
          >
            Cómo funciona
          </a>
          <BotonCuenta />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        {/* Portada */}
        <section className="grid items-center gap-12 py-12 md:grid-cols-2 md:py-20">
          <div className="flex flex-col items-start gap-6">
            <Logo grande />
            <p className="max-w-md text-lg text-muted">{producto.miniTexto}</p>
            <h1 className="max-w-lg font-serif text-4xl font-semibold leading-tight md:text-5xl">
              {producto.eslogan}
            </h1>
            <Link
              href="/food-list"
              className="mt-2 rounded-full px-9 py-4 text-lg font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)] transition hover:opacity-90"
              style={{ background: principal }}
            >
              {producto.botonPrincipal}
            </Link>
          </div>

          {/* Collage de fotos reales */}
          <div className="grid h-[380px] grid-cols-2 grid-rows-2 gap-4 md:h-[480px]">
            <FotoReceta
              receta={grande}
              className="row-span-2 rounded-3xl shadow-[0_20px_50px_rgba(28,25,23,0.15)]"
              sizes="(max-width: 768px) 50vw, 300px"
              priority
            />
            <FotoReceta
              receta={arriba}
              className="rounded-3xl shadow-[0_20px_50px_rgba(28,25,23,0.12)]"
              sizes="(max-width: 768px) 50vw, 300px"
              priority
            />
            <FotoReceta
              receta={abajo}
              className="rounded-3xl shadow-[0_20px_50px_rgba(28,25,23,0.12)]"
              sizes="(max-width: 768px) 50vw, 300px"
              priority
            />
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-6 border-t border-border py-16">
          <h2 className="mb-10 text-center font-serif text-3xl font-semibold md:text-4xl">Cómo funciona</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.pasos.map((paso, i) => (
              <div key={paso.titulo} className="rounded-2xl border border-border bg-white p-7 shadow-[0_8px_30px_rgba(28,25,23,0.06)]">
                <span
                  className="mb-5 flex h-10 w-10 items-center justify-center rounded-full font-semibold text-white"
                  style={{ background: i === 1 ? secundario : principal }}
                >
                  {i + 1}
                </span>
                <h3 className="mb-2 font-serif text-xl font-semibold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Beneficios */}
        <section className="border-t border-border py-16">
          <h2 className="mb-10 text-center font-serif text-3xl font-semibold md:text-4xl">Por qué SolvEat</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {producto.beneficios.map((b) => (
              <div key={b.titulo} className="text-center">
                <div className="mb-3 text-3xl">{b.emoji}</div>
                <h3 className="mb-1 font-serif text-xl font-semibold">{b.titulo}</h3>
                <p className="text-muted">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
