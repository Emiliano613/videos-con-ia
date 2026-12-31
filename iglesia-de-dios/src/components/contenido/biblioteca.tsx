"use client";

import { ArrowUpRight, BookOpen, BookOpenText, Download, FileText, LibraryBig, Mic, Search, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { claseBoton } from "@/components/ui/boton";
import { Ejemplo, Etiqueta } from "@/components/ui/piezas";
import { fechaCorta } from "@/lib/fechas";
import { normalizar, tamanoArchivo } from "@/lib/texto";
import { CATEGORIAS, type CategoriaDocumento, type Documento } from "@/lib/tipos";

const ICONOS: Record<CategoriaDocumento, LucideIcon> = { estudio: BookOpenText, documento: FileText, reflexion: BookOpen, grupo: Users, predicacion: Mic, recurso: LibraryBig };

function Acciones({ d, base }: { d: Documento; base: string }) {
  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      {d.contenido && <Link href={`${base}/${d.id}`} aria-label={`Leer ${d.titulo}`} className={claseBoton({ variante: "marino", tamano: "s" })}>Leer</Link>}
      {d.archivo_ruta && <a href={`/api/archivo/documentos/${d.id}`} aria-label={`Descargar ${d.titulo}`} className={claseBoton({ variante: "suave", tamano: "s" })}><Download className="size-4" aria-hidden /> Descargar</a>}
      {d.enlace && <a href={d.enlace} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${d.titulo} en otra pestaña`} className={claseBoton({ variante: "linea", tamano: "s" })}>Abrir <ArrowUpRight className="size-4" aria-hidden /></a>}
    </div>
  );
}

export function Biblioteca({ documentos, base, categorias = Object.keys(CATEGORIAS) as CategoriaDocumento[] }: {
  documentos: Documento[]; base: string; categorias?: CategoriaDocumento[];
}) {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState<CategoriaDocumento | null>(null);
  const consulta = normalizar(useDeferredValue(busqueda));
  const permitidos = documentos.filter((d) => categorias.includes(d.categoria));
  const buscados = permitidos.filter((d) => normalizar([d.titulo, d.descripcion, d.contenido, CATEGORIAS[d.categoria]].join(" ")).includes(consulta));
  const lista = buscados.filter((d) => !categoria || d.categoria === categoria);

  return (
    <div className="grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-14">
      <div role="group" aria-label="Categorías" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:flex-nowrap lg:gap-0.5">
        {[null, ...categorias].map((c) => {
          const n = buscados.filter((d) => !c || d.categoria === c).length;
          const Icono = c ? ICONOS[c] : null;
          return (
            <button
              key={c ?? "todo"} type="button" aria-pressed={categoria === c} onClick={() => setCategoria(c)}
              className="flex min-h-11 shrink-0 items-center gap-3 rounded-full border border-linea px-4 text-left font-medium text-tenue transition-colors hover:bg-niebla hover:text-marino aria-pressed:border-marino aria-pressed:bg-marino aria-pressed:text-white lg:rounded-campo lg:border-transparent"
            >
              {Icono && <Icono className="hidden size-5 lg:block" aria-hidden />}
              <span className="flex-1">{c ? CATEGORIAS[c] : "Todo"}</span>
              <span className="text-sm opacity-70">{n}</span>
            </button>
          );
        })}
      </div>
      <div>
        <label className="relative block">
          <span className="sr-only">Buscar en la biblioteca</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-tenue" aria-hidden />
          <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Busca un tema, un título o un pasaje" className="min-h-12 w-full rounded-full border border-[#aebccb] bg-white pl-12 pr-5 text-base focus:outline-2 focus:outline-oro" />
        </label>
        <p role="status" className="mt-4 text-sm text-tenue">{lista.length === 1 ? "1 resultado" : `${lista.length} resultados`}</p>
        {lista.length === 0 && <p className="mt-6 text-lg">{consulta ? "No encontramos nada con esa búsqueda. Prueba con otra palabra." : "Todavía no hay material en esta categoría."}</p>}
        <ul className="mt-2 divide-y divide-linea">
          {lista.map((d) => {
            const Icono = ICONOS[d.categoria];
            return (
              <li key={d.id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
                <span className="hidden size-14 shrink-0 place-items-center rounded-campo bg-cielo text-marino sm:grid"><Icono className="size-6" aria-hidden /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl text-marino">{d.titulo}</h3>
                  {d.descripcion && <p className="mt-1 text-tenue">{d.descripcion}</p>}
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-tenue">
                    <span>{CATEGORIAS[d.categoria]}</span>
                    <span>{fechaCorta(d.creado_en)}</span>
                    {d.archivo_tamano ? <span>{tamanoArchivo(d.archivo_tamano)}</span> : null}
                    {!d.publico && <Etiqueta tono="oro">Solo miembros</Etiqueta>}
                    <Ejemplo si={d.es_ejemplo} />
                  </p>
                </div>
                <Acciones d={d} base={base} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
