import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sugerencias, VistaPredicacion } from "@/components/contenido/vista-predicacion";
import { obtenerPredicaciones } from "@/lib/datos/publico";

type Props = { params: Promise<{ id: string }> };

async function buscar(params: Props["params"]) {
  const [{ id }, lista] = await Promise.all([params, obtenerPredicaciones()]);
  return { lista, p: lista.find((x) => x.id === id) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { p } = await buscar(params);
  return p ? { title: p.titulo, description: p.descripcion?.slice(0, 160) } : { title: "Predicación no encontrada" };
}

export default async function PaginaPredicacion({ params }: Props) {
  const { p, lista } = await buscar(params);
  if (!p) notFound();
  return <div className="contenedor py-10 sm:py-14"><VistaPredicacion p={p} otras={sugerencias(lista, p)} base="/predicaciones" /></div>;
}
