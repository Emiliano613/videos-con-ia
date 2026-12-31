import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VistaDocumento } from "@/components/contenido/vista-documento";
import { documentosMiembro } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Lectura" };

export default async function DocumentoMiembros({ params }: { params: Promise<{ id: string }> }) {
  await exigirMiembro();
  const { id } = await params;
  const d = (await documentosMiembro()).find((x) => x.id === id);
  if (!d) notFound();
  return <VistaDocumento d={d} base="/mi-iglesia/biblioteca" />;
}
