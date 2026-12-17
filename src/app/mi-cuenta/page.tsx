import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import type { Metadata } from "next";
import { withAuth, signOut } from "@workos-inc/authkit-nextjs";
import { Logo } from "@/components/Logo";
import { producto } from "@/content/producto";
import { recetas, type Receta } from "@/content/ejemplo";
import { planes } from "@/content/planes";
import { FotoReceta } from "@/components/FotoReceta";
import { Aparecer } from "@/components/Aparecer";
import { Contador } from "@/components/Contador";
import { Planes, type PlanVisible } from "./Planes";
import { leerPlan, LIMITE_FAVORITAS_GRATIS } from "@/lib/planes";
import { cambiarFavorita } from "@/app/favoritas/acciones";
import { idsFavoritas, leerMenu } from "@/lib/lecturas";
import { COMIDAS, DIAS, listaDeCompras, type Menu } from "@/app/mi-semana/semana";
import { Icono } from "@/components/Iconos";

export const metadata: Metadata = {
  title: "Mi cuenta · SolvEat",
};

const { principal, secundario } = producto.colores;
const DEGRADADO = "linear-gradient(120deg, #FFE7D1 0%, #FFF4EA 50%, #DDF3E6 100%)";

export default function MiCuentaPage() {
  async function salir() {
    "use server";
    await signOut();
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Volver al inicio">
          <Logo />
        </Link>
        <form action={salir}>
          <button
            type="submit"
            className="boton-vivo rounded-full border border-border px-5 py-2 text-sm font-medium hover:bg-stone-50"
          >
            Salir
          </button>
        </form>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 pb-16 pt-4">
        <Suspense fallback={<Esqueleto />}>
          <Panel />
        </Suspense>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 SolvEat</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}

function Esqueleto() {
  return (
    <div className="flex flex-col gap-6">
      <div className="h-56 animate-pulse rounded-3xl bg-stone-100" />
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-stone-100" />
        ))}
      </div>
      <div className="h-56 animate-pulse rounded-3xl bg-stone-100" />
    </div>
  );
}

// El día de hoy en Colombia, con el mismo id que usa el menú ("miercoles", "sabado"…).
function diaDeHoy() {
  const nombre = new Intl.DateTimeFormat("es-CO", { weekday: "long", timeZone: "America/Bogota" })
    .format(new Date())
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return DIAS.find((d) => d.id === nombre) ?? DIAS[0];
}

async function Panel() {
  await connection(); // se revisa en cada visita, no al publicar
  // Solo entra quien inició sesión; si no, el portero lo manda a entrar.
  const { user } = await withAuth({ ensureSignedIn: true });
  const nombre = user.firstName || user.email.split("@")[0];

  // Siempre con el id de quien entró: cada quien ve solo lo suyo.
  const [fav, men, pla] = await Promise.allSettled([idsFavoritas(user.id), leerMenu(user.id), leerPlan(user)]);
  // Si no se puede leer el plan, se muestra como Gratis
  const miPlan: PlanVisible = pla.status === "fulfilled" ? pla.value : { plan: "gratis", pruebaHasta: null, admin: false };
  const pro = miPlan.plan === "pro";
  const favoritas =
    fav.status === "fulfilled" ? fav.value.map((id) => recetas.find((r) => r.id === id)!).filter(Boolean) : null;
  const menu = men.status === "fulfilled" ? men.value : null;

  return (
    <>
      <Bienvenida nombre={nombre} pro={pro} admin={miPlan.admin} />
      <Aparecer>
        <Planes miPlan={miPlan} />
      </Aparecer>
      <Numeros favoritas={favoritas} menu={menu} pro={pro} />
      {pro && <HoyToca menu={menu} />}
      <MisFavoritas favoritas={favoritas} />
      <AccesosRapidos pro={pro} admin={miPlan.admin} />
    </>
  );
}

function Bienvenida({ nombre, pro, admin }: { nombre: string; pro: boolean; admin: boolean }) {
  return (
    <section className="entrar relative overflow-hidden rounded-3xl px-7 py-10 md:px-12 md:py-14" style={{ background: DEGRADADO }}>
      {/* Manchas de color que se mueven despacito */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="mancha absolute -left-16 -top-16 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: principal }} />
        <div
          className="mancha absolute -bottom-20 right-0 h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ background: secundario, animationDelay: "-6s" }}
        />
      </div>
      <div className="relative flex flex-col items-start gap-4">
        <span
          className="pop rounded-full bg-white/80 px-4 py-1.5 text-sm font-bold shadow-sm"
          style={{ color: pro ? principal : secundario, animationDelay: "200ms" }}
        >
          <Icono nombre={pro ? planes.pro.icono : planes.gratis.icono} className="mr-1 inline h-4 w-4 align-[-3px]" />
          {pro ? planes.pro.nombre : planes.gratis.nombre}
          {admin && " · Administradora"}
        </span>
        <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
          ¡Bienvenido a SolvEat, {nombre}! <span className="saludo">👋</span>
        </h1>
        <p className="max-w-lg text-lg text-stone-600">
          Qué bueno tenerte en la cocina. Aquí tienes tus favoritas, tu menú y tu mercado. ¿Qué preparamos hoy?
        </p>
        <Link
          href="/food-list"
          className="boton-vivo mt-2 inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-bold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
          style={{ background: principal }}
        >
          <Icono nombre="nevera" className="h-5 w-5 shrink-0" />
          <span className="sm:hidden">{producto.botonCorto}</span>
          <span className="hidden sm:inline">{producto.botonPrincipal}</span>
        </Link>
      </div>
    </section>
  );
}

function Numeros({ favoritas, menu, pro }: { favoritas: Receta[] | null; menu: Menu | null; pro: boolean }) {
  const cajas = [
    { icono: "corazon-lleno" as const, valor: favoritas?.length, texto: pro ? "favoritas" : `favoritas (de ${LIMITE_FAVORITAS_GRATIS} en el plan Gratis)`, href: "#favoritas", color: principal, bloqueada: false },
    {
      icono: "calendario" as const,
      valor: menu ? Object.keys(menu).length : undefined,
      texto: pro ? "de 14 comidas planeadas" : "Menú de la semana · Pro",
      href: pro ? "/mi-semana" : "#planes",
      color: secundario,
      bloqueada: !pro,
    },
    {
      icono: "carrito" as const,
      valor: menu ? listaDeCompras(menu).length : undefined,
      texto: pro ? "ingredientes en tu lista" : "Lista de mercado · Pro",
      href: pro ? "/mi-semana/compras" : "#planes",
      color: principal,
      bloqueada: !pro,
    },
  ];
  return (
    <section className="grid gap-4 sm:grid-cols-3" aria-label="Tus números">
      {cajas.map((c, i) => (
        <Link
          key={c.texto}
          href={c.href}
          className="entrar group flex items-center gap-4 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(28,25,23,0.1)]"
          style={{ borderColor: `${c.color}33`, background: `${c.color}0F`, animationDelay: `${150 + i * 120}ms` }}
        >
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            style={{ color: c.color }}
          >
            <Icono nombre={c.icono} className="h-7 w-7" />
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-4xl font-bold leading-none" style={{ color: c.color }}>
              {c.bloqueada ? (
                <Icono nombre="candado" className="h-8 w-8" />
              ) : c.valor === undefined ? (
                "–"
              ) : (
                <Contador valor={c.valor} />
              )}
            </span>
            <span className="mt-1 text-sm font-medium text-stone-600">{c.texto}</span>
          </span>
        </Link>
      ))}
    </section>
  );
}

function HoyToca({ menu }: { menu: Menu | null }) {
  const hoy = diaDeHoy();
  const comidas = COMIDAS.map((c) => ({
    comida: c,
    receta: menu ? recetas.find((r) => r.id === menu[`${hoy.id}-${c.id}`]) : undefined,
  }));
  const nada = comidas.every((c) => !c.receta);

  return (
    <Aparecer>
      <section className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">
          <Icono nombre="plato" style={{ color: principal }} className="mr-1 inline h-6 w-6 align-[-4px]" /> Hoy toca <span style={{ color: secundario }}>· {hoy.nombre}</span>
        </h2>
        {menu === null ? (
          <p className="rounded-2xl border border-border bg-card p-5 text-muted">No pudimos cargar tu menú 😅 Intenta en un momento.</p>
        ) : nada ? (
          <div
            className="flex flex-col items-start gap-4 rounded-3xl p-7 sm:flex-row sm:items-center sm:justify-between"
            style={{ background: DEGRADADO }}
          >
            <p className="text-lg font-medium">
              Hoy no tienes nada planeado 🤔 Escoge qué almorzar y cenar, y te armamos tu lista de mercado.
            </p>
            <Link
              href="/mi-semana"
              className="boton-vivo shrink-0 rounded-full px-6 py-3 font-bold text-white"
              style={{ background: secundario }}
            >
              Planear mi semana →
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {comidas.map(({ comida, receta }) =>
              receta ? (
                <div
                  key={comida.id}
                  className="group flex overflow-hidden rounded-2xl border border-border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(28,25,23,0.1)]"
                >
                  <FotoReceta
                    receta={receta}
                    className="w-32 shrink-0 sm:w-40 [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-110"
                    sizes="160px"
                  />
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: secundario }}>
                      <Icono nombre={comida.icono} className="mr-1 inline h-4 w-4 align-[-3px]" />
                      {comida.nombre}
                    </span>
                    <span className="font-serif text-lg font-semibold leading-tight">{receta.nombre}</span>
                    <span className="text-sm text-muted"><Icono nombre="reloj" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
                      {receta.tiempoMin} min · {receta.dificultad}</span>
                    <Link
                      href={`/food-list?receta=${receta.id}`}
                      className="boton-vivo mt-auto self-start rounded-full px-4 py-2 text-sm font-bold text-white"
                      style={{ background: principal }}
                    >
                      Ver receta
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  key={comida.id}
                  href="/mi-semana"
                  className="flex min-h-32 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-border text-muted transition duration-300 hover:scale-[1.02] hover:border-orange-300 hover:text-orange-500"
                >
                  <span className="text-sm font-semibold">
                    <Icono nombre={comida.icono} className="mr-1 inline h-4 w-4 align-[-3px]" />
                      {comida.nombre}
                  </span>
                  <span className="text-sm">+ Escoger receta</span>
                </Link>
              ),
            )}
          </div>
        )}
      </section>
    </Aparecer>
  );
}

function MisFavoritas({ favoritas }: { favoritas: Receta[] | null }) {
  async function quitar(formData: FormData) {
    "use server";
    await cambiarFavorita(String(formData.get("receta")), false);
  }

  return (
    <Aparecer>
      <section id="favoritas" className="flex scroll-mt-6 flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold"><Icono nombre="corazon-lleno" style={{ color: principal }} className="mr-1 inline h-6 w-6 align-[-4px]" /> Tus favoritas</h2>
        {favoritas === null ? (
          <p className="rounded-2xl border border-border bg-card p-5 text-muted">No pudimos cargar tus favoritas 😅 Intenta en un momento.</p>
        ) : favoritas.length === 0 ? (
          <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-border bg-card p-6">
            <p className="text-muted">Aún no tienes favoritas. Abre una receta y toca <Icono nombre="corazon" className="mx-0.5 inline h-4 w-4 align-[-3px]" /> Guardar en favoritas.</p>
            <Link href="/food-list" className="text-sm font-semibold" style={{ color: principal }}>
              Buscar recetas →
            </Link>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favoritas.map((r, i) => (
              <li
                key={r.id}
                className="entrar group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(255,122,0,0.15)]"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <Link href={`/food-list?receta=${r.id}`} className="flex flex-col">
                  <FotoReceta
                    receta={r}
                    className="aspect-[16/10] w-full [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-110"
                    sizes="(max-width: 640px) 100vw, 320px"
                  />
                  <span className="px-4 pt-3 font-serif text-lg font-semibold leading-tight">{r.nombre}</span>
                  <span className="px-4 text-sm text-muted">
                    <Icono nombre="reloj" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
                    {r.tiempoMin} min · {r.dificultad}
                  </span>
                </Link>
                <form action={quitar} className="flex items-center justify-between px-4 pb-3 pt-2">
                  <Link href={`/food-list?receta=${r.id}`} className="text-sm font-semibold" style={{ color: principal }}>
                    Ver receta →
                  </Link>
                  <input type="hidden" name="receta" value={r.id} />
                  <button
                    type="submit"
                    aria-label={`Quitar ${r.nombre} de favoritas`}
                    className="rounded-full px-3 py-1 text-sm text-muted transition hover:bg-stone-100"
                  >
                    Quitar
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Aparecer>
  );
}

function AccesosRapidos({ pro, admin }: { pro: boolean; admin: boolean }) {
  const accesos = [
    { icono: "nevera" as const, titulo: "Mi nevera", texto: "Busca recetas con lo que tienes", href: "/food-list", bloqueado: false, fondo: `linear-gradient(135deg, ${principal}, #FFA54D)` },
    { icono: "calendario" as const, titulo: "Mi menú", texto: "Planea tu semana", href: "/mi-semana", bloqueado: !pro, fondo: `linear-gradient(135deg, ${secundario}, #5CC285)` },
    { icono: "carrito" as const, titulo: "Lista de compras", texto: "Lo que necesitas del mercado", href: "/mi-semana/compras", bloqueado: !pro, fondo: `linear-gradient(135deg, #F2994A, ${principal})` },
    ...(admin
      ? [{ icono: "portapapeles" as const, titulo: "Administrar", texto: "Quién tiene el Plan Pro", href: "/admin", bloqueado: false, fondo: "linear-gradient(135deg, #44403C, #1C1917)" }]
      : []),
  ];
  return (
    <Aparecer>
      <section className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold"><Icono nombre="rayo" style={{ color: principal }} className="mr-1 inline h-6 w-6 align-[-4px]" /> Accesos rápidos</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {accesos.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="boton-vivo group relative flex items-center gap-4 rounded-2xl p-5 text-white shadow-[0_10px_30px_rgba(28,25,23,0.12)]"
              style={{ background: a.fondo }}
            >
              <span className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12">
                <Icono nombre={a.icono} className="h-10 w-10" />
              </span>
              <span className="flex flex-col">
                <span className="font-serif text-xl font-semibold">{a.titulo}</span>
                <span className="text-sm text-white/90">{a.texto}</span>
              </span>
              {a.bloqueado && (
                <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/25 px-2 py-1 text-[10px] font-bold uppercase tracking-wider">
                  <Icono nombre="candado" className="h-3.5 w-3.5" />
                  Pro
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>
    </Aparecer>
  );
}
