import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ViewTransition } from "react";
import { Portada } from "@/components/contenido/portada";
import { TarjetaPredicacion } from "@/components/contenido/predicaciones";
import { Reproductor } from "@/components/contenido/reproductor";
import { Ejemplo } from "@/components/ui/piezas";
import { fechaMedia } from "@/lib/fechas";
import type { Predicacion } from "@/lib/tipos";

export function VistaPredicacion({ p, otras, base }: { p: Predicacion; otras: Predicacion[]; base: string }) {
  const datos = [["Predicador", p.predicador], ["Pasaje", p.pasaje], ["Serie", p.serie], ["Fecha", fechaMedia(p.fecha)]].filter(([, v]) => v);
  return (
    <article>
      <Link href={base} className="inline-flex min-h-11 items-center gap-2 font-medium text-acero underline-offset-4 hover:underline"><ArrowLeft className="size-4" aria-hidden /> Todas las predicaciones</Link>
      <div className="mt-4 grid gap-10 lg:grid-cols-[1.9fr_1fr]">
        <Reproductor p={p}>
          <ViewTransition name={`predicacion-${p.id}`} share="viaje" default="none"><Portada p={p} grande sizes="(min-width: 1024px) 65vw, 100vw" /></ViewTransition>
        </Reproductor>
        <div>
          <Ejemplo si={p.es_ejemplo} className="mb-3" />
          <h1 className="titulo-m text-marino">{p.titulo}</h1>
          <dl className="mt-6 divide-y divide-linea border-y border-linea">
            {datos.map(([k, v]) => <div key={k} className="flex justify-between gap-6 py-3"><dt className="text-tenue">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
          </dl>
          {p.descripcion && <p className="mt-6 whitespace-pre-line">{p.descripcion}</p>}
        </div>
      </div>
      {otras.length > 0 && (
        <section className="mt-20 border-t border-linea pt-12">
          <h2 className="titulo-m text-marino">Sigue escuchando</h2>
          <ul className="mt-8 grid gap-8 text-marino sm:grid-cols-2 lg:grid-cols-3">{otras.map((o) => <li key={o.id}><TarjetaPredicacion p={o} base={base} /></li>)}</ul>
        </section>
      )}
    </article>
  );
}

/** Tres sugerencias: primero de la misma serie, luego las más recientes. */
export const sugerencias = (lista: Predicacion[], p: Predicacion) =>
  lista.filter((o) => o.id !== p.id).sort((a, b) => Number(b.serie === p.serie && !!p.serie) - Number(a.serie === p.serie && !!p.serie)).slice(0, 3);
