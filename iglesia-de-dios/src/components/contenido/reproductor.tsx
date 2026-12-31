"use client";

import { Play } from "lucide-react";
import { useState, type ReactNode } from "react";
import { contarReproduccion } from "@/lib/acciones/actividad";
import type { Predicacion } from "@/lib/tipos";
import { leerVideo } from "@/lib/video";

const esAudio = (ruta: string) => /\.(mp3|m4a|ogg)$/i.test(ruta);

/**
 * El reproductor externo se carga solo al presionar "Reproducir": la página
 * abre más rápido y YouTube o Facebook no reciben datos de quien solo mira.
 */
export function Reproductor({ p, children }: { p: Predicacion; children: ReactNode }) {
  const [activo, setActivo] = useState(false);
  const video = leerVideo(p.video_url);
  const archivo = p.archivo_ruta ? `/api/archivo/predicaciones/${p.id}` : null;

  if (!video && !archivo) {
    return (
      <div>
        {children}
        <p className="mt-4 rounded-campo bg-niebla px-5 py-4 text-tenue">
          {p.es_ejemplo ? "Esta es una predicación de ejemplo. El reproductor aparecerá aquí cuando un editor agregue el video." : "El video de esta predicación aún no está disponible."}
        </p>
      </div>
    );
  }
  if (!activo) {
    return (
      <button
        type="button" aria-label={`Reproducir ${p.titulo}`}
        onClick={() => { setActivo(true); void contarReproduccion(p.id); }}
        className="group relative block w-full rounded-panel text-left"
      >
        {children}
        <span className="absolute inset-0 grid place-items-center rounded-panel bg-noche/25 transition-colors group-hover:bg-noche/10">
          <span className="flex items-center gap-3 rounded-full bg-oro px-7 py-4 text-lg font-bold text-noche shadow-alto transition-transform duration-300 group-hover:scale-105"><Play className="size-5 fill-current" aria-hidden /> Reproducir</span>
        </span>
      </button>
    );
  }
  if (video) {
    return <iframe src={`${video.insertar}&autoplay=1`} title={p.titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="aspect-video w-full rounded-panel border-0 bg-black" />;
  }
  return esAudio(p.archivo_ruta!) ? (
    <div>{children}<audio src={archivo!} controls autoPlay className="mt-4 w-full" /></div>
  ) : (
    <video src={archivo!} controls autoPlay playsInline className="aspect-video w-full rounded-panel bg-black" />
  );
}
