import type { Metadata } from "next";
import { TarjetaTestimonio } from "@/components/admin/testimonios";
import { EncabezadoPagina, Vacio } from "@/components/ui/piezas";
import { exigirRol } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Testimonio } from "@/lib/tipos";

export const metadata: Metadata = { title: "Testimonios" };

export default async function TestimoniosAdmin() {
  await exigirRol("editor", "admin");
  // El orden del tipo en la base de datos deja primero los pendientes.
  const { data, error } = await (await crearCliente()).from("testimonios").select("id, titulo, contenido, autor_nombre, es_ejemplo, creado_en, estado")
    .order("estado").order("creado_en", { ascending: false }).limit(300);
  if (error) throw new Error(`No se pudieron cargar los testimonios: ${error.message}`);
  return (
    <>
      <EncabezadoPagina titulo="Testimonios">Léelos antes de publicarlos. Los aprobados se muestran solo a los miembros.</EncabezadoPagina>
      {data.length ? <ul className="max-w-3xl space-y-5">{(data as Testimonio[]).map((t) => <TarjetaTestimonio key={t.id} t={t} />)}</ul> : <Vacio titulo="No hay testimonios"><p>Cuando un miembro envíe el suyo, aparecerá aquí para revisión.</p></Vacio>}
    </>
  );
}
