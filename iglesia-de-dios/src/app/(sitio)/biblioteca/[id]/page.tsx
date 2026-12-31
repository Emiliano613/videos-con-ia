import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VistaDocumento } from "@/components/contenido/vista-documento";
import { obtenerDocumentos } from "@/lib/datos/publico";

type Props = { params: Promise<{ id: string }> };

async function buscar(params: Props["params"]) {
  const [{ id }, lista] = await Promise.all([params, obtenerDocumentos()]);
  return lista.find((x) => x.id === id);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await buscar(params);
  return d ? { title: d.titulo, description: d.descripcion ?? undefined } : { title: "Documento no encontrado" };
}

export default async function PaginaDocumento({ params }: Props) {
  const d = await buscar(params);
  if (!d) notFound();
  return <div className="contenedor py-10 sm:py-14"><VistaDocumento d={d} base="/biblioteca" /></div>;
}
