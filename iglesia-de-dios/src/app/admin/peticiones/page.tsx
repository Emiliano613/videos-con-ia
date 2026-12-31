import type { Metadata } from "next";
import { PeticionesCompartidas } from "@/components/admin/peticiones";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { exigirRol } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Peticion } from "@/lib/tipos";

export const metadata: Metadata = { title: "Peticiones de oración" };

export default async function Peticiones() {
  await exigirRol("lider", "admin");
  const { data, error } = await (await crearCliente()).from("peticiones").select("*, respuestas_peticion(id, autor_nombre, mensaje, creado_en)")
    .eq("visibilidad", "lideres").order("creado_en", { ascending: false }).order("creado_en", { referencedTable: "respuestas_peticion" }).limit(300);
  if (error) throw new Error(`No se pudieron cargar las peticiones: ${error.message}`);
  return (
    <>
      <EncabezadoPagina titulo="Peticiones de oración">Son confidenciales. Solo ves las que cada hermano decidió compartir con los líderes.</EncabezadoPagina>
      <PeticionesCompartidas lista={data as Peticion[]} />
    </>
  );
}
