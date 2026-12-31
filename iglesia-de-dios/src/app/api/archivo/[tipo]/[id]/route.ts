import { NextResponse } from "next/server";
import { z } from "zod";
import { SUPABASE_LISTO } from "@/lib/entorno";
import { crearCliente } from "@/lib/supabase/servidor";

/**
 * Entrega un archivo privado mediante un enlace firmado de corta duración.
 * La fila y el archivo se leen con la sesión de quien lo pide: sin permiso, 404.
 */
export async function GET(_: Request, { params }: { params: Promise<{ tipo: string; id: string }> }) {
  const { tipo, id } = await params;
  const noExiste = () => new NextResponse("No encontramos este archivo o no tienes permiso para verlo.", { status: 404 });
  if (!SUPABASE_LISTO || !z.uuid().safeParse(id).success || (tipo !== "documentos" && tipo !== "predicaciones")) return noExiste();

  const supabase = await crearCliente();
  const { data: fila } = await supabase
    .from(tipo)
    .select(tipo === "documentos" ? "archivo_ruta, archivo_nombre" : "archivo_ruta")
    .eq("id", id)
    .maybeSingle<{ archivo_ruta: string | null; archivo_nombre?: string | null }>();
  if (!fila?.archivo_ruta) return noExiste();

  const { data, error } = await supabase.storage.from(tipo).createSignedUrl(
    fila.archivo_ruta,
    tipo === "documentos" ? 60 : 4 * 3600,
    tipo === "documentos" ? { download: fila.archivo_nombre ?? true } : undefined,
  );
  if (error) return noExiste();
  if (tipo === "documentos") await supabase.rpc("registrar_actividad", { p_tipo: "documento_descargado", p_objeto: id });
  return NextResponse.redirect(data.signedUrl, { headers: { "Cache-Control": "private, no-store" } });
}
