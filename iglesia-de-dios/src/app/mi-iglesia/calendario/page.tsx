import type { Metadata } from "next";
import { Calendario } from "@/components/contenido/calendario";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { eventosMiembro } from "@/lib/datos/miembro";
import { claveDia } from "@/lib/fechas";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Calendario" };

export default async function CalendarioMiembros() {
  await exigirMiembro();
  const eventos = await eventosMiembro();
  return (
    <>
      <EncabezadoPagina titulo="Calendario">Incluye las actividades públicas y las que son solo para miembros.</EncabezadoPagina>
      <Calendario eventos={eventos} hoy={claveDia(new Date())} />
    </>
  );
}
