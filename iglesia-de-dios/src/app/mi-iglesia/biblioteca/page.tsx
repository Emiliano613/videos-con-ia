import type { Metadata } from "next";
import { Biblioteca } from "@/components/contenido/biblioteca";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { documentosMiembro } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Biblioteca" };

export default async function BibliotecaMiembros() {
  await exigirMiembro();
  return (
    <>
      <EncabezadoPagina titulo="Biblioteca">Estudios, reflexiones y documentos, incluidos los reservados para miembros.</EncabezadoPagina>
      <Biblioteca documentos={await documentosMiembro()} base="/mi-iglesia/biblioteca" />
    </>
  );
}
