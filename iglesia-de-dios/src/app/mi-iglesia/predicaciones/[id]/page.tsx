import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sugerencias, VistaPredicacion } from "@/components/contenido/vista-predicacion";
import { predicacionesMiembro } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Predicación" };

export default async function PredicacionMiembros({ params }: { params: Promise<{ id: string }> }) {
  await exigirMiembro();
  const { id } = await params;
  const lista = await predicacionesMiembro();
  const p = lista.find((x) => x.id === id);
  if (!p) notFound();
  return <VistaPredicacion p={p} otras={sugerencias(lista, p)} base="/mi-iglesia/predicaciones" />;
}
