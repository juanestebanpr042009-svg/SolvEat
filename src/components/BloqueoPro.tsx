import Link from "next/link";
import { producto } from "@/content/producto";
import { planes } from "@/content/planes";
import { Icono } from "@/components/Iconos";

const { principal, secundario } = producto.colores;

// Tarjeta amable para lo que es solo del Plan Pro.
export function BloqueoPro({ que }: { que: string }) {
  return (
    <section
      className="entrar flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed px-6 py-12 text-center"
      style={{ borderColor: `${principal}55`, background: "linear-gradient(120deg, #FFF4EA 0%, #FFFFFF 50%, #EEF8F2 100%)" }}
    >
      <span
        className="pop flex h-16 w-16 items-center justify-center rounded-full text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
        style={{ background: principal }}
      >
        <Icono nombre="candado" className="h-8 w-8" />
      </span>
      <h2 className="font-serif text-3xl font-semibold">Esto es del {planes.pro.nombre}</h2>
      <p className="max-w-md text-lg text-muted">
        Con el {planes.pro.nombre} desbloqueas {que}. Pruébalo {planes.pro.diasDePrueba} días gratis.
      </p>
      <Link
        href="/mi-cuenta#planes"
        className="boton-vivo inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
        style={{ background: principal }}
      >
        <Icono nombre="destello" className="h-5 w-5" />
        Probar {planes.pro.diasDePrueba} días gratis
      </Link>
      <span className="text-sm font-medium" style={{ color: secundario }}>
        Modo prueba: no se cobra nada.
      </span>
    </section>
  );
}
