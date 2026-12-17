import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withAuth, getWorkOS } from "@workos-inc/authkit-nextjs";
import { Logo } from "@/components/Logo";
import { Icono } from "@/components/Iconos";
import { producto } from "@/content/producto";
import { despensa } from "@/lib/supabase";
import { esAdmin } from "@/lib/planes";

export const metadata: Metadata = {
  title: "Administrar · SolvEat",
  robots: { index: false, follow: false },
};

const { principal, secundario } = producto.colores;

const fecha = (iso: string | null) =>
  iso
    ? new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", year: "numeric", timeZone: "America/Bogota" }).format(
        new Date(iso),
      )
    : "–";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="Volver al inicio">
          <Logo />
        </Link>
        <Link href="/mi-cuenta" className="text-sm font-medium text-muted hover:underline">
          ← Mi cuenta
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-stone-100" />}>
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

async function Panel() {
  await connection(); // se revisa en cada visita
  const { user } = await withAuth();
  // Solo la cuenta administradora: para cualquier otra, esta página no existe.
  if (!esAdmin(user)) notFound();

  const db = despensa();
  if (!db) return <Aviso texto="Falta configurar Supabase." />;
  const { data: filas, error } = await db
    .from("planes")
    .select("user_id, prueba_hasta, creado")
    .eq("plan", "pro")
    .order("creado", { ascending: false });
  if (error) return <Aviso texto="No pudimos leer los planes 😅 Intenta en un momento." />;

  // Nombres y correos se consultan en WorkOS en el momento: no se guardan en ningún lado.
  let personas: { id: string; nombre: string; correo: string }[] = [];
  try {
    const usuarios = await (await getWorkOS().userManagement.listUsers({ limit: 100 })).autoPagination();
    personas = usuarios.map((u) => ({
      id: u.id,
      nombre: [u.firstName, u.lastName].filter(Boolean).join(" ") || "Sin nombre",
      correo: u.email,
    }));
  } catch {
    personas = [];
  }
  const quien = (id: string) => personas.find((p) => p.id === id);
  const total = personas.length;
  const pro = filas.length;
  const gratis = Math.max(total - pro - 1, 0); // sin contar la cuenta administradora

  return (
    <>
      <section className="flex flex-col gap-2">
        <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: principal }}>
          Solo para la administradora
        </p>
        <h1 className="font-serif text-4xl font-semibold md:text-5xl">¿Quién tiene el Plan Pro?</h1>
        <p className="text-lg text-muted">Modo prueba: nadie paga nada. No guardamos datos de tarjetas.</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Caja icono="hoja" valor={total ? String(gratis) : "–"} texto="personas en el Plan Gratis" color={secundario} />
        <Caja icono="destello" valor={String(pro)} texto="personas en el Plan Pro" color={principal} />
        <Caja icono="sonrisa" valor={total ? String(total) : "–"} texto="cuentas en total" color="#44403C" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-serif text-2xl font-semibold">Cuentas Pro</h2>
        {pro === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-card p-6 text-muted">
            Todavía nadie activó el Plan Pro.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-border bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3">Persona</th>
                  <th className="px-4 py-3">Empezó</th>
                  <th className="px-4 py-3">Prueba hasta</th>
                  <th className="px-4 py-3">Estado</th>
                </tr>
              </thead>
              <tbody>
                {filas.map((f) => {
                  const p = quien(f.user_id);
                  const enPrueba = f.prueba_hasta && new Date(f.prueba_hasta) > new Date();
                  return (
                    <tr key={f.user_id} className="border-t border-border">
                      <td className="px-4 py-3">
                        <span className="block font-semibold">{p?.nombre ?? "Cuenta"}</span>
                        <span className="text-xs text-muted">{p?.correo ?? f.user_id}</span>
                      </td>
                      <td className="px-4 py-3">{fecha(f.creado)}</td>
                      <td className="px-4 py-3">{fecha(f.prueba_hasta)}</td>
                      <td className="px-4 py-3">
                        <span
                          className="rounded-full px-3 py-1 text-xs font-bold"
                          style={enPrueba ? { background: `${principal}1A`, color: principal } : { background: `${secundario}1A`, color: secundario }}
                        >
                          {enPrueba ? "En prueba" : "Pro"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function Caja({ icono, valor, texto, color }: { icono: "hoja" | "destello" | "sonrisa"; valor: string; texto: string; color: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border p-5" style={{ borderColor: `${color}33`, background: `${color}0F` }}>
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm" style={{ color }}>
        <Icono nombre={icono} className="h-7 w-7" />
      </span>
      <span className="flex flex-col">
        <span className="font-serif text-4xl font-bold leading-none" style={{ color }}>
          {valor}
        </span>
        <span className="mt-1 text-sm font-medium text-stone-600">{texto}</span>
      </span>
    </div>
  );
}

function Aviso({ texto }: { texto: string }) {
  return <p className="rounded-2xl border border-border bg-card p-6 text-muted">{texto}</p>;
}
