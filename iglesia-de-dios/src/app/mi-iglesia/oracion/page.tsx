import type { Metadata } from "next";
import { MisPeticiones, NuevaPeticion } from "@/components/portal/oracion";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { misPeticiones } from "@/lib/datos/miembro";
import { exigirMiembro } from "@/lib/sesion";

export const metadata: Metadata = { title: "Oración" };

export default async function Oracion() {
  const perfil = await exigirMiembro();
  const lista = await misPeticiones(perfil.id);
  return (
    <>
      <EncabezadoPagina titulo="Peticiones de oración">Escribe lo que llevas en el corazón. Tú decides quién puede leerlo, y puedes cambiar de opinión después.</EncabezadoPagina>
      <div className="grid items-start gap-10 xl:grid-cols-[1fr_1.05fr]">
        <NuevaPeticion />
        <section><h2 className="mb-4 text-2xl text-marino">Mis peticiones</h2><MisPeticiones lista={lista} /></section>
      </div>
    </>
  );
}
