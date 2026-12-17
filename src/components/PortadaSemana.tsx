import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { recetas } from "@/content/ejemplo";
import { COMIDAS, DIAS, listaDeCompras, mayuscula, type Menu } from "@/app/mi-semana/semana";
import { FotoReceta } from "@/components/FotoReceta";
import { Aparecer } from "@/components/Aparecer";
import { Icono } from "@/components/Iconos";

const { principal, secundario } = producto.colores;

// Menú de EJEMPLO para la vista previa (no es el menú de ningún usuario).
const MENU_EJEMPLO: Menu = {
  "lunes-almuerzo": "arroz-con-pollo",
  "lunes-cena": "arepas-rellenas",
  "martes-almuerzo": "pasta-carbonara",
  "martes-cena": "tacos-de-carne",
  "miercoles-almuerzo": "bandeja-paisa",
  "miercoles-cena": "shakshuka",
};
const DIAS_EJEMPLO = DIAS.slice(0, 3);

// Lista de mercado de ejemplo: los ingredientes que más se repiten en esas recetas.
const LISTA_EJEMPLO = listaDeCompras(MENU_EJEMPLO)
  .toSorted((a, b) => b.partes.length - a.partes.length)
  .slice(0, 6);

// Sección de la portada: "Organiza tu semana y tu mercado".
export function PortadaSemana() {
  return (
    <section id="tu-semana" className="scroll-mt-6 border-t border-border py-16">
      <Aparecer className="mb-10 text-center">
        <h2 className="font-serif text-3xl font-semibold md:text-4xl">Organiza tu semana y tu mercado</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Escoge qué vas a almorzar y cenar cada día, y SolvEat arma solita tu lista de mercado con todo lo que
          necesitas.
        </p>
      </Aparecer>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Mini calendario de ejemplo */}
        <Aparecer>
          <div className="h-full rounded-3xl border border-border bg-card p-4 shadow-[0_8px_30px_rgba(28,25,23,0.06)] sm:p-5">
            <p className="mb-4 flex items-center gap-2 font-serif text-xl font-semibold">
              <Icono nombre="calendario" className="h-6 w-6" style={{ color: secundario }} />
              Tu menú de la semana
              <span className="rounded-full bg-white px-2.5 py-0.5 font-sans text-xs font-medium text-muted">Ejemplo</span>
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {DIAS_EJEMPLO.map((dia, d) => (
                <div key={dia.id} className="flex flex-col gap-2">
                  <h3
                    className="text-center text-xs font-semibold uppercase tracking-widest sm:text-sm"
                    style={{ color: secundario }}
                  >
                    {dia.nombre}
                  </h3>
                  {COMIDAS.map((comida, c) => {
                    const receta = recetas.find((r) => r.id === MENU_EJEMPLO[`${dia.id}-${comida.id}`])!;
                    return (
                      <div
                        key={comida.id}
                        className="group entrar overflow-hidden rounded-xl border border-border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(28,25,23,0.1)]"
                        style={{ animationDelay: `${(d * 2 + c) * 90}ms` }}
                      >
                        <FotoReceta
                          receta={receta}
                          className="aspect-[4/3] w-full [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-110"
                          sizes="(max-width: 640px) 33vw, 180px"
                        />
                        <span className="block px-2 pt-1.5 text-[11px] font-medium text-muted sm:text-xs">
                          <Icono nombre={comida.icono} className="mr-0.5 inline h-3 w-3 align-[-1px]" />
                          {comida.nombre}
                        </span>
                        <span className="block px-2 pb-2 text-xs font-semibold leading-tight sm:text-sm">
                          {receta.nombre}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Aparecer>

        {/* Mini lista de mercado de ejemplo */}
        <Aparecer retraso={150}>
          <div className="h-full rounded-3xl border border-border bg-white p-5 shadow-[0_8px_30px_rgba(28,25,23,0.06)]">
            <p className="mb-4 flex items-center gap-2 font-serif text-xl font-semibold">
              <Icono nombre="carrito" className="h-6 w-6" style={{ color: secundario }} />
              Tu lista de mercado
              <span className="rounded-full bg-card px-2.5 py-0.5 font-sans text-xs font-medium text-muted">Ejemplo</span>
            </p>
            <ul className="flex flex-col divide-y divide-border">
              {LISTA_EJEMPLO.map((l, i) => {
                const lista = i < 2;
                return (
                  <li key={l.nombre} className="flex items-start gap-3 py-2.5">
                    <span
                      aria-label={lista ? "Ya está en el carrito" : "Falta comprar"}
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 text-white"
                      style={lista ? { background: secundario, borderColor: secundario } : { borderColor: "#d6d3d1" }}
                    >
                      {lista && <Icono nombre="check" className="h-3.5 w-3.5" />}
                    </span>
                    <span className={lista ? "text-muted line-through" : ""}>
                      <strong className="font-semibold">{mayuscula(l.nombre)}</strong>
                      <span className="block text-xs text-muted">
                        Para {l.partes.map((p) => p.receta).join(", ")}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Aparecer>
      </div>

      <Aparecer retraso={200}>
        <div
          className="mt-8 flex flex-col items-center gap-4 rounded-3xl px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left"
          style={{ background: "linear-gradient(120deg, #FFE7D1 0%, #FFF4EA 50%, #DDF3E6 100%)" }}
        >
          <Suspense fallback={<span className="block h-12 w-full max-w-md animate-pulse rounded-full bg-white/60" />}>
            <LlamadoSemana />
          </Suspense>
        </div>
      </Aparecer>
    </section>
  );
}

async function LlamadoSemana() {
  await connection(); // se revisa en cada visita, no al publicar
  const { user } = await withAuth();

  if (user) {
    return (
      <>
        <p className="text-lg font-semibold">Tu menú y tu lista de mercado te están esperando 🙌</p>
        <Link
          href="/mi-semana"
          className="boton-vivo shrink-0 rounded-full px-8 py-3.5 font-bold text-white shadow-[0_10px_30px_rgba(46,158,91,0.3)]"
          style={{ background: secundario }}
        >
          Ir a mi menú →
        </Link>
      </>
    );
  }

  return (
    <>
      <p className="text-lg font-semibold">Para armar tu menú y tu lista de mercado, inicia sesión 🔐</p>
      {/* <a> normal (no Link) para que el navegador vaya directo al portero. */}
      <a
        href="/entrar"
        className="boton-vivo shrink-0 rounded-full px-8 py-3.5 font-bold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
        style={{ background: principal }}
      >
        Iniciar sesión
      </a>
    </>
  );
}
