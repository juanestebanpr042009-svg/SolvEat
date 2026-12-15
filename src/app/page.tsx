import Link from "next/link";
import { producto } from "@/content/producto";
import { Logo } from "@/components/Logo";
import { Huevito, Tomate, Arepa, Aguacate } from "@/components/Munequitos";

export default function Home() {
  const { principal, secundario } = producto.colores;

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <a
          href="#como-funciona"
          className="rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-semibold transition hover:bg-foreground hover:text-background"
        >
          Cómo funciona
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        {/* Portada */}
        <section className="relative flex flex-col items-center py-14 text-center md:py-24">
          {/* Muñequitos alrededor (computador) */}
          <Huevito size={120} className="flotar absolute left-0 top-6 hidden md:block lg:left-8" />
          <Arepa size={130} className="flotar-lento absolute bottom-4 left-10 hidden md:block lg:left-24" />
          <Tomate size={120} className="flotar-lento absolute right-0 top-4 hidden md:block lg:right-8" />
          <Aguacate size={120} className="flotar absolute bottom-2 right-10 hidden md:block lg:right-24" />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <Logo grande />
            <p className="max-w-md text-lg font-medium text-muted md:text-xl">{producto.miniTexto}</p>
            <h1 className="max-w-xl text-3xl font-extrabold leading-tight md:text-5xl">
              {producto.eslogan}
            </h1>
            <Link
              href="/food-list"
              className="mt-2 rounded-full border-[3px] border-foreground px-10 py-4 text-xl font-bold text-white shadow-[4px_4px_0_#2B2118] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#2B2118]"
              style={{ background: principal }}
            >
              {producto.botonPrincipal}
            </Link>
          </div>

          {/* Muñequitos en fila (celular) */}
          <div className="mt-10 flex items-end justify-center gap-1 md:hidden">
            <Huevito size={70} className="flotar" />
            <Tomate size={70} className="flotar-lento" />
            <Arepa size={76} className="flotar" />
            <Aguacate size={70} className="flotar-lento" />
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-6 py-14">
          <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Cómo funciona</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {producto.pasos.map((paso, i) => (
              <div
                key={paso.titulo}
                className="rounded-3xl border-[3px] border-foreground bg-card p-6 shadow-[4px_4px_0_#2B2118]"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-white"
                    style={{ background: i === 1 ? secundario : principal }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-3xl">{paso.emoji}</span>
                </div>
                <h3 className="mb-1 text-xl font-bold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Beneficios */}
        <section className="py-14">
          <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Por qué SolvEat</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {producto.beneficios.map((b) => (
              <div key={b.titulo} className="rounded-3xl p-6 text-center" style={{ background: "#FFEBD6" }}>
                <div className="mb-2 text-4xl">{b.emoji}</div>
                <h3 className="mb-1 text-xl font-bold">{b.titulo}</h3>
                <p className="text-muted">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t-2 border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
