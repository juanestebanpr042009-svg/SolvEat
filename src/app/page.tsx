import Link from "next/link";
import { producto } from "@/content/producto";
import { recetas } from "@/content/ejemplo";
import { Logo } from "@/components/Logo";
import { FotoReceta } from "@/components/FotoReceta";
import { BotonCuenta } from "@/components/BotonCuenta";
import { Aparecer } from "@/components/Aparecer";
import { PortadaSemana } from "@/components/PortadaSemana";
import { Icono } from "@/components/Iconos";
import { VideoPortada } from "@/components/VideoPortada";

const receta = (id: string) => recetas.find((r) => r.id === id)!;

export default function Home() {
  const { principal, secundario } = producto.colores;
  const [grande, arriba, abajo] = [receta("bandeja-paisa"), receta("pasta-carbonara"), receta("shakshuka")];

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Manchas de color de la marca que se mueven despacito */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden">
        <div className="mancha absolute -left-24 top-10 h-80 w-80 rounded-full opacity-25 blur-3xl" style={{ background: principal }} />
        <div className="mancha absolute right-0 top-40 h-96 w-96 rounded-full opacity-20 blur-3xl" style={{ background: secundario, animationDelay: "-5s" }} />
        <div className="mancha absolute left-1/3 top-[420px] h-72 w-72 rounded-full opacity-15 blur-3xl" style={{ background: principal, animationDelay: "-9s" }} />
      </div>
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-3">
          <a
            href="#como-funciona"
            className="boton-vivo hidden rounded-full border border-border bg-white/70 px-5 py-2 text-sm font-medium backdrop-blur hover:bg-stone-50 sm:block"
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
            <div className="entrar">
              <Logo grande />
            </div>
            <p className="entrar max-w-md text-lg text-muted" style={{ animationDelay: "120ms" }}>
              {producto.miniTexto}
            </p>
            <h1
              className="entrar max-w-lg font-serif text-4xl font-semibold leading-tight md:text-5xl"
              style={{ animationDelay: "240ms" }}
            >
              {producto.eslogan}
            </h1>
            <div className="entrar flex flex-wrap gap-2" style={{ animationDelay: "320ms" }}>
              {producto.beneficios.map((b, i) => (
                <span
                  key={b.titulo}
                  className="rounded-full px-3 py-1 text-sm font-medium"
                  style={{ background: `${i === 1 ? secundario : principal}1A`, color: i === 1 ? secundario : principal }}
                >
                  <Icono nombre={b.icono} className="mr-1 inline h-4 w-4 align-[-3px]" />
                  {b.titulo}
                </span>
              ))}
            </div>
            <Link
              href="/food-list"
              className="boton-vivo entrar mt-2 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-lg font-bold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)] hover:shadow-[0_16px_40px_rgba(255,122,0,0.5)]"
              style={{ background: principal, animationDelay: "400ms" }}
            >
              <Icono nombre="nevera" className="h-6 w-6 shrink-0" />
              <span className="sm:hidden">{producto.botonCorto}</span>
              <span className="hidden sm:inline">{producto.botonPrincipal}</span>
            </Link>
          </div>

          {/* Collage de fotos reales */}
          <div className="relative grid h-[380px] grid-cols-2 grid-rows-2 gap-4 md:h-[480px]">
            {[
              { r: grande, extra: "row-span-2", retraso: "200ms", flotar: "0s" },
              { r: arriba, extra: "", retraso: "350ms", flotar: "-2s" },
              { r: abajo, extra: "", retraso: "500ms", flotar: "-4s" },
            ].map(({ r, extra, retraso, flotar }) => (
              <div key={r.id} className={`entrar ${extra}`} style={{ animationDelay: retraso }}>
                <div className="flotar h-full" style={{ animationDelay: flotar }}>
                  <div className="group h-full overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(28,25,23,0.15)]">
                    <FotoReceta
                      receta={r}
                      className="h-full rounded-3xl transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 300px"
                      priority
                    />
                  </div>
                </div>
              </div>
            ))}
            <span
              className="pop absolute -bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-[0_10px_30px_rgba(28,25,23,0.15)]"
              style={{ animationDelay: "800ms", color: secundario }}
            >
              <Icono nombre="sarten" className="mr-1 inline h-4 w-4 align-[-3px]" />
              {recetas.length} recetas listas
            </span>
          </div>
        </section>

        {/* Video de presentación */}
        <VideoPortada />

        {/* Menú de la semana y lista de mercado */}
        <PortadaSemana />

        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-6 border-t border-border py-16">
          <h2 className="mb-10 text-center font-serif text-3xl font-semibold md:text-4xl">Cómo funciona</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.pasos.map((paso, i) => (
              <Aparecer key={paso.titulo} retraso={i * 150} className="h-full">
                <div
                  className="group relative h-full overflow-hidden rounded-2xl border border-border bg-white p-7 shadow-[0_8px_30px_rgba(28,25,23,0.06)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(28,25,23,0.12)]"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{ background: i === 1 ? secundario : principal }}
                  />
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      style={{ background: `${i === 1 ? secundario : principal}1A`, color: i === 1 ? secundario : principal }}
                    >
                      <Icono nombre={paso.icono} className="h-8 w-8" />
                    </span>
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-white"
                      style={{ background: i === 1 ? secundario : principal }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-semibold">{paso.titulo}</h3>
                  <p className="text-muted">{paso.texto}</p>
                </div>
              </Aparecer>
            ))}
          </div>
        </section>

        {/* Beneficios */}
        <section className="border-t border-border py-16">
          <h2 className="mb-10 text-center font-serif text-3xl font-semibold md:text-4xl">Por qué <span className="texto-brillo">SolvEat</span></h2>
          <div className="grid gap-10 md:grid-cols-3">
            {producto.beneficios.map((b, i) => (
              <Aparecer key={b.titulo} retraso={i * 150}>
                <div className="group text-center">
                  <div
                    className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    style={{ background: `linear-gradient(135deg, ${principal}26, ${secundario}26)`, color: i === 1 ? secundario : principal }}
                  >
                    <Icono nombre={b.icono} className="h-10 w-10" />
                  </div>
                  <h3 className="mb-1 font-serif text-xl font-semibold">{b.titulo}</h3>
                  <p className="text-muted">{b.texto}</p>
                </div>
              </Aparecer>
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
