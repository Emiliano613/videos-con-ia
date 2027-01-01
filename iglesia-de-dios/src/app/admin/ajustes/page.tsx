import type { Metadata } from "next";
import { Ajustes } from "@/components/admin/ajustes";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { ASISTENTE_LISTO } from "@/lib/asistente/servicio";
import { ajustesAsistente } from "@/lib/datos/miembro";
import { exigirRol } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Configuracion } from "@/lib/tipos";

export const metadata: Metadata = { title: "Ajustes" };

export default async function PaginaAjustes() {
  await exigirRol("admin");
  const asistente = await ajustesAsistente();
  const { data, error } = await (await crearCliente()).from("configuracion").select("*").single<Configuracion>();
  if (error) throw new Error(`No se pudieron cargar los ajustes: ${error.message}`);
  return (
    <>
      <EncabezadoPagina titulo="Ajustes">Los datos reales de la congregación. Lo que dejes vacío aparece como “Por confirmar”.</EncabezadoPagina>
      <Ajustes c={data} asistente={asistente} asistenteListo={ASISTENTE_LISTO} />
    </>
  );
}
