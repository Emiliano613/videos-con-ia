import "server-only";
import { crearCliente } from "@/lib/supabase/servidor";
import type { AjustesAsistente, Anuncio, Documento, Evento, Peticion, Predicacion, Testimonio } from "@/lib/tipos";

/*
 * Lecturas con la sesión de cada persona. No se guardan en caché: la RLS decide
 * qué filas ve cada quien.
 */

function datos<T>(que: string, r: { data: unknown; error: { message: string } | null }): T {
  if (r.error) throw new Error(`No se pudo cargar ${que}: ${r.error.message}`);
  return r.data as T;
}

export async function anunciosVigentes(limite = 50) {
  const s = await crearCliente();
  const hoy = new Date().toISOString().slice(0, 10);
  return datos<Anuncio[]>("los avisos", await s.from("anuncios").select("*").eq("publicado", true)
    .or(`expira_en.is.null,expira_en.gte.${hoy}`)
    .order("importante", { ascending: false }).order("creado_en", { ascending: false }).limit(limite));
}

export async function eventosMiembro() {
  const s = await crearCliente();
  const desde = new Date(Date.now() - 45 * 86_400_000).toISOString();
  return datos<Evento[]>("el calendario", await s.from("eventos").select("*").eq("publicado", true).gte("inicio", desde).order("inicio").limit(300));
}

export async function predicacionesMiembro() {
  const s = await crearCliente();
  return datos<Predicacion[]>("las predicaciones", await s.from("predicaciones").select("*").eq("publicado", true).order("fecha", { ascending: false }).limit(300));
}

export async function documentosMiembro() {
  const s = await crearCliente();
  return datos<Documento[]>("la biblioteca", await s.from("documentos").select("*").eq("publicado", true).order("creado_en", { ascending: false }).limit(500));
}

export async function misPeticiones(usuarioId: string) {
  const s = await crearCliente();
  return datos<Peticion[]>("tus peticiones", await s.from("peticiones").select("*, respuestas_peticion(id, autor_nombre, mensaje, creado_en)")
    .eq("usuario_id", usuarioId).order("creado_en", { ascending: false })
    .order("creado_en", { referencedTable: "respuestas_peticion" }));
}

export async function testimoniosPublicados() {
  const s = await crearCliente();
  return datos<Testimonio[]>("los testimonios", await s.rpc("testimonios_publicados"));
}

export async function misTestimonios(usuarioId: string) {
  const s = await crearCliente();
  return datos<Testimonio[]>("tus testimonios", await s.from("testimonios").select("id, titulo, contenido, autor_nombre, es_ejemplo, creado_en, estado")
    .eq("usuario_id", usuarioId).order("creado_en", { ascending: false }));
}

export async function ajustesAsistente() {
  const s = await crearCliente();
  return datos<AjustesAsistente>("el asistente", await s.from("asistente_ajustes").select("activo, limite_diario, notas").single());
}
