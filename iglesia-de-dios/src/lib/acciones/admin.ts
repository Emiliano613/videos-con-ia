"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import type { NombreEntidad } from "@/lib/admin/entidades";
import { desdeCampoLocal } from "@/lib/fechas";
import { casilla, enlaceOpcional, erroresDe, opcional, texto } from "@/lib/formularios";
import { obtenerPerfil } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import { CATEGORIAS, GRUPOS, TIPOS_EVENTO, type Resultado, type Rol } from "@/lib/tipos";
import { leerVideo } from "@/lib/video";

/*
 * Cada acción comprueba el rol antes de escribir. Es una segunda barrera: aunque
 * faltara, la RLS rechazaría la operación porque se usa la sesión de la persona.
 */
async function conRol(...roles: Rol[]) {
  const p = await obtenerPerfil();
  return p && p.estado === "activo" && roles.includes(p.rol) ? crearCliente() : null;
}
const SIN_PERMISO: Resultado = { ok: false, mensaje: "Tu cuenta no tiene permiso para hacer esto." };
const uuid = z.uuid();

const fechaHora = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/, "Elige fecha y hora.").transform((v) => desdeCampoLocal(v.slice(0, 16)));
const fecha = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Elige una fecha.");
const vacioANulo = <T extends z.ZodType>(t: T) => z.preprocess((v) => (v === "" || v === undefined ? null : v), t.nullable());
const claves = <T extends string>(o: Record<T, string>) => Object.keys(o) as [T, ...T[]];
const ruta = z.string().regex(/^[\w-]+(\.\w{2,5})?$/).optional().or(z.literal("")).transform((v) => v || null);
const titulo = texto(3, 160, "Escribe un título.");

const ESQUEMAS = {
  anuncios: z.object({
    titulo, contenido: texto(3, 5000, "Escribe el mensaje."), importante: casilla, publicado: casilla, expira_en: vacioANulo(fecha),
  }),
  eventos: z.object({
    titulo, tipo: z.enum(claves(TIPOS_EVENTO), "Elige un tipo."), lugar: opcional(240), inicio: fechaHora, fin: vacioANulo(fechaHora),
    todo_el_dia: casilla, descripcion: opcional(5000), enlace: enlaceOpcional, publico: casilla, publicado: casilla,
  }).refine((e) => !e.fin || e.fin >= e.inicio, { path: ["fin"], message: "Debe terminar después de empezar." }),
  predicaciones: z.object({
    titulo, predicador: opcional(120), fecha, pasaje: opcional(120), serie: opcional(120), descripcion: opcional(5000),
    video_url: enlaceOpcional.refine((v) => !v || leerVideo(v), "Pega un enlace a un video de YouTube o Facebook."),
    archivo_ruta: ruta, publico: casilla, publicado: casilla,
  }),
  documentos: z.object({
    titulo, grupo: z.enum(claves(GRUPOS), "Elige un grupo."), categoria: z.enum(claves(CATEGORIAS), "Elige un tipo de material."), descripcion: opcional(2000), contenido: opcional(60000),
    enlace: enlaceOpcional, archivo_ruta: ruta, archivo_nombre: opcional(240),
    archivo_tamano: vacioANulo(z.coerce.number().int().nonnegative()), publico: casilla, publicado: casilla,
  }).refine((d) => d.contenido || d.enlace || d.archivo_ruta, { path: ["archivo"], message: "Agrega un archivo, un texto o un enlace." }),
} satisfies Record<NombreEntidad, z.ZodType>;

const esEntidad = (v: string): v is NombreEntidad => Object.hasOwn(ESQUEMAS, v);
const CON_ARCHIVO = (e: NombreEntidad) => e === "documentos" || e === "predicaciones";

export async function guardarContenido(entidad: string, id: string | null, _: Resultado | null, form: FormData): Promise<Resultado> {
  const supabase = await conRol("editor", "admin");
  if (!supabase) return SIN_PERMISO;
  if (!esEntidad(entidad) || (id && !uuid.safeParse(id).success)) return { ok: false, mensaje: "Contenido no válido." };
  const v = ESQUEMAS[entidad].safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);

  const fila: Record<string, unknown> = { ...v.data, es_ejemplo: false };
  if (id) {
    const anterior = CON_ARCHIVO(entidad) ? (await supabase.from(entidad).select("archivo_ruta").eq("id", id).maybeSingle()).data : null;
    const { data, error } = await supabase.from(entidad).update(fila).eq("id", id).select("id");
    if (error || !data?.length) return { ok: false, mensaje: "No se guardó. Es posible que alguien lo haya eliminado." };
    const vieja = anterior?.archivo_ruta as string | null | undefined;
    if (vieja && vieja !== (v.data as { archivo_ruta?: string | null }).archivo_ruta) await supabase.storage.from(entidad).remove([vieja]);
  } else {
    const { error } = await supabase.from(entidad).insert(fila);
    if (error) return { ok: false, mensaje: "No se guardó. Vuelve a intentarlo." };
  }
  updateTag(entidad);
  refresh();
  return { ok: true, mensaje: id ? "Cambios guardados." : "Creado correctamente." };
}

export async function eliminarContenido(entidad: string, id: string): Promise<Resultado> {
  const supabase = await conRol("editor", "admin");
  if (!supabase) return SIN_PERMISO;
  if (!esEntidad(entidad) || !uuid.safeParse(id).success) return { ok: false, mensaje: "Contenido no válido." };
  const { data, error } = await supabase.from(entidad).delete().eq("id", id).select("*");
  if (error || !data?.length) return { ok: false, mensaje: "No se pudo eliminar." };
  const ruta = CON_ARCHIVO(entidad) ? (data[0].archivo_ruta as string | null) : null;
  if (ruta) await supabase.storage.from(entidad).remove([ruta]);
  updateTag(entidad);
  refresh();
  return { ok: true, mensaje: "Eliminado." };
}

export async function actualizarUsuario(id: string, rol: string, estado: string): Promise<Resultado> {
  const supabase = await conRol("admin");
  if (!supabase) return SIN_PERMISO;
  const v = z.object({
    id: uuid, rol: z.enum(["miembro", "lider", "editor", "admin"]), estado: z.enum(["pendiente", "activo", "suspendido"]),
  }).safeParse({ id, rol, estado });
  if (!v.success) return { ok: false, mensaje: "Datos no válidos." };
  const { error } = await supabase.rpc("admin_actualizar_usuario", { p_id: v.data.id, p_rol: v.data.rol, p_estado: v.data.estado });
  if (error) return { ok: false, mensaje: error.message.includes("ultimo_admin") ? "Debe quedar al menos un administrador activo." : "No se pudo actualizar la cuenta." };
  refresh();
  return { ok: true, mensaje: "Cuenta actualizada." };
}

export async function eliminarUsuario(id: string): Promise<Resultado> {
  const supabase = await conRol("admin");
  if (!supabase) return SIN_PERMISO;
  if (!uuid.safeParse(id).success) return { ok: false, mensaje: "Cuenta no válida." };
  const { error } = await supabase.rpc("admin_eliminar_usuario", { p_id: id });
  if (error) return { ok: false, mensaje: error.message.includes("ultimo_admin") ? "Debe quedar al menos un administrador activo." : "No se pudo eliminar la cuenta." };
  refresh();
  return { ok: true, mensaje: "Cuenta eliminada." };
}

export async function moderarTestimonio(id: string, estado: "aprobado" | "rechazado" | "pendiente"): Promise<Resultado> {
  const supabase = await conRol("editor", "admin");
  if (!supabase) return SIN_PERMISO;
  if (!uuid.safeParse(id).success) return { ok: false, mensaje: "Testimonio no válido." };
  const { data, error } = await supabase.from("testimonios").update({ estado }).eq("id", id).select("id");
  if (error || !data?.length) return { ok: false, mensaje: "No se pudo actualizar el testimonio." };
  refresh();
  return { ok: true, mensaje: estado === "aprobado" ? "Testimonio publicado." : estado === "rechazado" ? "Testimonio rechazado." : "Testimonio en revisión." };
}

export async function guardarAjustes(_: Resultado | null, form: FormData): Promise<Resultado> {
  const supabase = await conRol("admin");
  if (!supabase) return SIN_PERMISO;
  const v = z.object({
    nombre_congregacion: opcional(120), direccion: opcional(240), mapa_url: enlaceOpcional, telefono: opcional(30), whatsapp: opcional(30),
    correo: vacioANulo(z.email("Escribe un correo válido.")), horarios: opcional(1000), presentacion: opcional(2000),
    pastor_nombre: opcional(120), pastor_mensaje: opcional(3000), pastor_foto: ruta,
    facebook_url: enlaceOpcional, youtube_url: enlaceOpcional, instagram_url: enlaceOpcional, transmision_url: enlaceOpcional, en_vivo: casilla,
    versiculo_texto: texto(5, 400, "Escribe el versículo."), versiculo_cita: texto(3, 60, "Escribe la cita."), aprobar_registros: casilla,
  }).refine((a) => !a.en_vivo || a.transmision_url, { path: ["transmision_url"], message: "Agrega el enlace antes de marcar la transmisión en vivo." })
    .safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const { data, error } = await supabase.from("configuracion").update(v.data).eq("id", true).select("id");
  if (error || !data?.length) return { ok: false, mensaje: "No se guardaron los ajustes." };
  updateTag("configuracion");
  refresh();
  return { ok: true, mensaje: "Ajustes guardados. El sitio público ya los muestra." };
}

export async function guardarAsistente(_: Resultado | null, form: FormData): Promise<Resultado> {
  const supabase = await conRol("admin");
  if (!supabase) return SIN_PERMISO;
  const v = z.object({
    activo: casilla, notas: opcional(6000),
    limite_diario: z.coerce.number("Escribe un número.").int("Escribe un número entero.").min(1, "Mínimo 1 pregunta.").max(200, "Máximo 200 preguntas."),
  }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const { data, error } = await supabase.from("asistente_ajustes").update(v.data).eq("id", true).select("id");
  if (error || !data?.length) return { ok: false, mensaje: "No se guardaron los cambios del asistente." };
  refresh();
  return { ok: true, mensaje: "Asistente actualizado." };
}

export async function borrarEjemplos(): Promise<Resultado> {
  const supabase = await conRol("admin");
  if (!supabase) return SIN_PERMISO;
  let total = 0;
  for (const tabla of ["anuncios", "eventos", "predicaciones", "documentos", "testimonios"] as const) {
    const { data, error } = await supabase.from(tabla).delete().eq("es_ejemplo", true).select("id");
    if (error) return { ok: false, mensaje: `No se pudo borrar el contenido de ejemplo de ${tabla}.` };
    total += data.length;
    updateTag(tabla);
  }
  refresh();
  return { ok: true, mensaje: total ? `Se borraron ${total} elementos de ejemplo.` : "Ya no quedaba contenido de ejemplo." };
}
