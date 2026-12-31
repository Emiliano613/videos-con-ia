import type { Metadata } from "next";
import { Biblioteca } from "@/components/contenido/biblioteca";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { documentosMiembro } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Recursos cristianos" };

export default async function Recursos() {
  await exigirMiembro();
  return (
    <>
      <EncabezadoPagina titulo="Recursos cristianos">Herramientas para leer la Biblia, enseñar y servir en tu grupo.</EncabezadoPagina>
      <Biblioteca documentos={await documentosMiembro()} base="/mi-iglesia/biblioteca" categorias={["recurso", "grupo"]} />
    </>
  );
}
