"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { ViewTransition, useDeferredValue, useMemo, useState } from "react";
import { Portada } from "@/components/contenido/portada";
import { Boton } from "@/components/ui/boton";
import { Ejemplo } from "@/components/ui/piezas";
import { fechaMedia } from "@/lib/fechas";
import { normalizar } from "@/lib/texto";
import type { Predicacion } from "@/lib/tipos";

export function TarjetaPredicacion({ p, base }: { p: Predicacion; base: string }) {
  return (
    <Link href={`${base}/${p.id}`} className="group block">
      <ViewTransition name={`predicacion-${p.id}`} share="viaje" default="none"><Portada p={p} /></ViewTransition>
      <h3 className="mt-4 text-xl underline-offset-4 group-hover:underline">{p.titulo}</h3>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm opacity-80">
        {[p.predicador, fechaMedia(p.fecha)].filter(Boolean).join(", ")} <Ejemplo si={p.es_ejemplo} />
      </p>
    </Link>
  );
}

/** Archivo completo con buscador, series y carga por tandas. */
export function ArchivoPredicaciones({ lista, base }: { lista: Predicacion[]; base: string }) {
  const [busqueda, setBusqueda] = useState("");
  const [serie, setSerie] = useState("");
  const [visibles, setVisibles] = useState(12);
  const consulta = normalizar(useDeferredValue(busqueda));
  const series = useMemo(() => [...new Set(lista.flatMap((p) => p.serie ?? []))], [lista]);
  const encontradas = lista.filter((p) =>
    (!serie || p.serie === serie) && normalizar([p.titulo, p.predicador, p.pasaje, p.serie, p.descripcion].join(" ")).includes(consulta));

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="relative block">
          <span className="sr-only">Buscar predicaciones</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-tenue" aria-hidden />
          <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Busca por título, predicador o pasaje" className="min-h-12 w-full rounded-full border border-[#aebccb] bg-white pl-12 pr-5 text-base focus:outline-2 focus:outline-oro" />
        </label>
        {series.length > 0 && (
          <label>
            <span className="sr-only">Serie</span>
            <select value={serie} onChange={(e) => setSerie(e.target.value)} className="min-h-12 w-full rounded-full border border-[#aebccb] bg-white px-5 text-base">
              <option value="">Todas las series</option>
              {series.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        )}
      </div>
      <p role="status" className="mt-4 text-sm text-tenue">{encontradas.length === 1 ? "1 predicación" : `${encontradas.length} predicaciones`}</p>
      {encontradas.length === 0 && <p className="mt-8 text-lg">No encontramos predicaciones con esa búsqueda. Prueba con otra palabra o quita el filtro de serie.</p>}
      <ul className="mt-6 grid gap-x-8 gap-y-12 text-marino sm:grid-cols-2 lg:grid-cols-3">
        {encontradas.slice(0, visibles).map((p) => <li key={p.id}><TarjetaPredicacion p={p} base={base} /></li>)}
      </ul>
      {encontradas.length > visibles && <div className="mt-12 text-center"><Boton variante="linea" onClick={() => setVisibles((v) => v + 12)}>Mostrar más</Boton></div>}
    </div>
  );
}
