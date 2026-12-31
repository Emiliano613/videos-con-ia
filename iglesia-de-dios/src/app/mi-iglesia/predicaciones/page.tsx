import type { Metadata } from "next";
import { ArchivoPredicaciones } from "@/components/contenido/predicaciones";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { predicacionesMiembro } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Predicaciones" };

export default async function PredicacionesMiembros() {
  await exigirMiembro();
  return (
    <>
      <EncabezadoPagina titulo="Predicaciones">Todos los mensajes, incluidos los reservados para miembros.</EncabezadoPagina>
      <ArchivoPredicaciones lista={await predicacionesMiembro()} base="/mi-iglesia/predicaciones" />
    </>
  );
}
