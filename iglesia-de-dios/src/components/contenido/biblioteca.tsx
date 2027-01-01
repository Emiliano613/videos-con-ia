"use client";

import { ArrowUpRight, BookOpen, BookOpenText, Download, FileText, LibraryBig, Mic, Search, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useRef, useState } from "react";
import { claseBoton } from "@/components/ui/boton";
import { Ejemplo, Etiqueta } from "@/components/ui/piezas";
import { fechaCorta } from "@/lib/fechas";
import { normalizar, tamanoArchivo } from "@/lib/texto";
import { CATEGORIAS, GRUPOS, type CategoriaDocumento, type Documento, type GrupoIglesia } from "@/lib/tipos";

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

const ORDEN_GRUPOS = Object.keys(GRUPOS) as GrupoIglesia[];

function Material({ d, base, nivel: Titulo }: { d: Documento; base: string; nivel: "h2" | "h3" }) {
  const Icono = ICONOS[d.categoria];
  return (
    <li className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
      <span className="hidden size-14 shrink-0 place-items-center rounded-campo bg-cielo text-marino sm:grid"><Icono className="size-6" aria-hidden /></span>
      <div className="min-w-0 flex-1">
        <Titulo className="text-xl text-marino">{d.titulo}</Titulo>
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
}

export function Biblioteca({ documentos, base, categorias = Object.keys(CATEGORIAS) as CategoriaDocumento[] }: {
  documentos: Documento[]; base: string; categorias?: CategoriaDocumento[];
}) {
  const [busqueda, setBusqueda] = useState("");
  const [grupo, setGrupo] = useState<GrupoIglesia | null>(null);
  const [categoria, setCategoria] = useState<CategoriaDocumento | null>(null);
  const resultados = useRef<HTMLDivElement>(null);
  const elegirGrupo = (g: GrupoIglesia | null) => {
    setGrupo(g);
    setCategoria(null);
    // En celular y tableta el material queda debajo de los grupos: bajamos hasta él.
    if (window.innerWidth < 1024) resultados.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const consulta = normalizar(useDeferredValue(busqueda));
  const permitidos = documentos.filter((d) => categorias.includes(d.categoria));
  const buscados = permitidos.filter((d) => normalizar([d.titulo, d.descripcion, d.contenido, CATEGORIAS[d.categoria], GRUPOS[d.grupo]].join(" ")).includes(consulta));
  const delGrupo = buscados.filter((d) => !grupo || d.grupo === grupo);
  const lista = delGrupo.filter((d) => !categoria || d.categoria === categoria);
  const secciones = ORDEN_GRUPOS.map((g) => ({ g, material: lista.filter((d) => d.grupo === g) })).filter((s) => s.material.length > 0);

  return (
    <>
      <div role="group" aria-label="Grupos de la iglesia" className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mb-14">
        {[null, ...ORDEN_GRUPOS].map((g) => {
          const n = buscados.filter((d) => !g || d.grupo === g).length;
          return (
            <button
              key={g ?? "todos"} type="button" aria-pressed={grupo === g} onClick={() => elegirGrupo(g)}
              className="group flex min-h-24 flex-col items-start justify-between gap-3 rounded-campo border border-linea bg-white p-3 text-left text-marino min-[22rem]:p-4 transition-colors hover:border-marino aria-pressed:border-marino aria-pressed:bg-marino aria-pressed:text-white sm:p-5"
            >
              <span className="font-titulo text-lg leading-tight min-[22rem]:text-xl sm:text-2xl">{g ? GRUPOS[g] : "Todos los grupos"}</span>
              <span className="text-sm text-tenue group-aria-pressed:text-white/80">{n === 0 ? "Sin material" : n === 1 ? "1 material" : `${n} materiales`}</span>
            </button>
          );
        })}
      </div>
      <div ref={resultados} className="grid scroll-mt-24 gap-8 lg:grid-cols-[15rem_1fr] lg:gap-14">
        <div role="group" aria-label="Tipo de material" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:flex-nowrap lg:gap-0.5">
          {[null, ...categorias].map((c) => {
            const n = delGrupo.filter((d) => !c || d.categoria === c).length;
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
          <p role="status" className="mt-4 text-sm text-tenue">{lista.length === 1 ? "1 resultado" : `${lista.length} resultados`}{grupo && ` en ${GRUPOS[grupo]}`}</p>
          {lista.length === 0 && <p className="mt-6 text-lg">{consulta ? "No encontramos nada con esa búsqueda. Prueba con otra palabra." : grupo && !categoria ? `Todavía no hay material en el grupo ${GRUPOS[grupo]}.` : "Todavía no hay material aquí."}</p>}
          {grupo ? <ul className="mt-2 divide-y divide-linea">{lista.map((d) => <Material key={d.id} d={d} base={base} nivel="h2" />)}</ul>
            : secciones.map(({ g, material }) => (
              <section key={g} aria-labelledby={`grupo-${g}`} className="mt-10 first-of-type:mt-6">
                <h2 id={`grupo-${g}`} className="border-b-2 border-oro pb-2 text-2xl text-marino">{GRUPOS[g]}</h2>
                <ul className="divide-y divide-linea">{material.map((d) => <Material key={d.id} d={d} base={base} nivel="h3" />)}</ul>
              </section>
            ))}
        </div>
      </div>
    </>
  );
}
