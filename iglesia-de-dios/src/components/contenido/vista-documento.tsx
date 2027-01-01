import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import { BotonImprimir } from "@/components/contenido/imprimir";
import { claseBoton } from "@/components/ui/boton";
import { Ejemplo, TextoLargo } from "@/components/ui/piezas";
import { fechaMedia } from "@/lib/fechas";
import { CATEGORIAS, GRUPOS, type Documento } from "@/lib/tipos";

export function VistaDocumento({ d, base }: { d: Documento; base: string }) {
  return (
    <article className="max-w-[46rem]">
      <Link href={base} className="no-imprimir inline-flex min-h-11 items-center gap-2 font-medium text-acero underline-offset-4 hover:underline"><ArrowLeft className="size-4" aria-hidden /> Biblioteca</Link>
      <h1 className="titulo-l mt-5 text-marino">{d.titulo}</h1>
      <p className="mt-4 flex flex-wrap items-center gap-3 text-tenue">{d.grupo !== "general" && `${GRUPOS[d.grupo]}, `}{CATEGORIAS[d.categoria]}, {fechaMedia(d.creado_en)} <Ejemplo si={d.es_ejemplo} /></p>
      <div className="no-imprimir mt-6 flex flex-wrap gap-3 border-b border-linea pb-8">
        {d.archivo_ruta && <a href={`/api/archivo/documentos/${d.id}`} className={claseBoton({ tamano: "s" })}><Download className="size-4" aria-hidden /> Descargar archivo</a>}
        {d.enlace && <a href={d.enlace} target="_blank" rel="noopener noreferrer" className={claseBoton({ variante: "linea", tamano: "s" })}>Abrir enlace <ArrowUpRight className="size-4" aria-hidden /></a>}
        {d.contenido && <BotonImprimir />}
      </div>
      <div className="mt-10">{d.contenido ? <TextoLargo texto={d.contenido} /> : <p>{d.descripcion}</p>}</div>
    </article>
  );
}
