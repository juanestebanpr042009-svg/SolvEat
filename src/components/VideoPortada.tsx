"use client";

import { useRef } from "react";
import { contar } from "@/lib/metricas";
import { Aparecer } from "@/components/Aparecer";

// Video de presentación de SolvEat (44 s, con la voz de Gustove).
// No arranca solo: la persona le da play.
export function VideoPortada() {
  const contado = useRef(false);

  return (
    <section id="video" className="scroll-mt-6 py-12">
      <Aparecer>
        <h2 className="mb-6 text-center font-serif text-3xl font-semibold md:text-4xl">
          Mira <span style={{ color: "#FF7A00" }}>SolvEat</span> en 44 segundos
        </h2>
        <div
          className="mx-auto w-full max-w-4xl overflow-hidden rounded-3xl bg-white p-2 shadow-[0_24px_60px_rgba(28,25,23,0.14)]"
          style={{ border: "3px solid #2E9E5B" }}
        >
          <video
            className="block aspect-video w-full rounded-2xl bg-black"
            src="/video/solveat.mp4"
            poster="/video/solveat-portada.jpg"
            controls
            playsInline
            preload="none"
            onPlay={() => {
              if (contado.current) return;
              contado.current = true;
              contar("video_portada_play", {});
            }}
          >
            Tu navegador no puede mostrar este video.
          </video>
        </div>
      </Aparecer>
    </section>
  );
}
