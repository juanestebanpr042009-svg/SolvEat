import Image from "next/image";
import type { Receta } from "@/content/ejemplo";

// Foto real de la receta. Si todavía no tiene foto, muestra un fondo elegante con el nombre.
export function FotoReceta({
  receta,
  className = "",
  sizes = "(max-width: 768px) 100vw, 600px",
  priority = false,
}: {
  receta: Receta;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
      {receta.foto ? (
        <Image
          src={receta.foto.archivo}
          alt={`Foto de ${receta.nombre}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-50 via-stone-100 to-emerald-50 p-4 text-center">
          <span className="font-serif text-xl italic text-stone-500">{receta.nombre}</span>
        </div>
      )}
    </div>
  );
}

export function CreditoFoto({ receta }: { receta: Receta }) {
  if (!receta.foto) return null;
  const { autor, licencia, fuente } = receta.foto;
  return (
    <p className="text-xs text-muted">
      Foto:{" "}
      {fuente ? (
        <a href={fuente} target="_blank" rel="noopener noreferrer" className="underline">
          {autor}
        </a>
      ) : (
        autor
      )}{" "}
      · {licencia}
    </p>
  );
}
