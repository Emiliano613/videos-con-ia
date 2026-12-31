"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { casilla, erroresDe, texto } from "@/lib/formularios";
import { obtenerPerfil } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Resultado } from "@/lib/tipos";

const SIN_SESION: Resultado = { ok: false, mensaje: "Tu sesión terminó o tu cuenta no está activa. Vuelve a entrar." };
const id = z.uuid();

async function miembroActivo() {
  const p = await obtenerPerfil();
  return p?.estado === "activo" ? p : null;
}

export async function enviarPeticion(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!(await miembroActivo())) return SIN_SESION;
  const v = z.object({
    asunto: texto(3, 120, "Escribe un asunto."),
    contenido: texto(5, 3000, "Escribe tu petición."),
    visibilidad: z.enum(["privada", "lideres"], "Elige quién puede leerla."),
  }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { data, error } = await supabase.from("peticiones").insert(v.data).select("folio").single();
  if (error) {
    return { ok: false, mensaje: error.message.includes("limite_diario") ? "Llegaste al máximo de peticiones por hoy. Mañana podrás enviar más." : "No se pudo enviar. Tu texto sigue aquí, vuelve a intentarlo." };
  }
  refresh();
  return {
    ok: true,
    folio: data.folio,
    mensaje: v.data.visibilidad === "privada"
      ? "Quedó guardada en tu espacio. Solo tú puedes leerla."
      : "La recibieron los líderes autorizados. Aquí verás cuando respondan.",
  };
}

export async function cambiarVisibilidad(peticionId: string, visibilidad: "privada" | "lideres"): Promise<Resultado> {
  if (!(await miembroActivo())) return SIN_SESION;
  if (!id.safeParse(peticionId).success) return { ok: false, mensaje: "Petición no válida." };
  const supabase = await crearCliente();
  const { error } = await supabase.rpc("cambiar_visibilidad_peticion", { p_id: peticionId, p_visibilidad: visibilidad });
  if (error) return { ok: false, mensaje: "No se pudo cambiar quién la lee." };
  refresh();
  return { ok: true, mensaje: visibilidad === "privada" ? "Ahora solo tú puedes leerla." : "Compartida con los líderes." };
}

export async function cambiarEstadoPeticion(peticionId: string, estado: string): Promise<Resultado> {
  if (!(await miembroActivo())) return SIN_SESION;
  const v = z.object({ id, estado: z.enum(["recibida", "en_oracion", "respondida", "cerrada"]) }).safeParse({ id: peticionId, estado });
  if (!v.success) return { ok: false, mensaje: "Estado no válido." };
  const supabase = await crearCliente();
  const { error } = await supabase.rpc("cambiar_estado_peticion", { p_id: v.data.id, p_estado: v.data.estado });
  if (error) return { ok: false, mensaje: "No se pudo cambiar el estado." };
  refresh();
  return { ok: true, mensaje: "Estado actualizado." };
}

export async function eliminarPeticion(peticionId: string): Promise<Resultado> {
  const perfil = await miembroActivo();
  if (!perfil) return SIN_SESION;
  const supabase = await crearCliente();
  const { data, error } = await supabase.from("peticiones").delete().eq("id", peticionId).eq("usuario_id", perfil.id).select("id");
  if (error || !data?.length) return { ok: false, mensaje: "No se pudo eliminar la petición." };
  refresh();
  return { ok: true, mensaje: "Petición eliminada." };
}

export async function responderPeticion(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!(await miembroActivo())) return SIN_SESION;
  const v = z.object({ peticion_id: id, mensaje: texto(2, 2000, "Escribe un mensaje.") }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { error } = await supabase.from("respuestas_peticion").insert(v.data);
  if (error) return { ok: false, mensaje: "No se pudo enviar. Es posible que la persona haya hecho privada su petición." };
  refresh();
  return { ok: true, mensaje: "Mensaje enviado." };
}

export async function enviarTestimonio(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!(await miembroActivo())) return SIN_SESION;
  const v = z.object({
    titulo: texto(3, 120, "Escribe un título."),
    contenido: texto(20, 5000, "Cuenta tu testimonio."),
    mostrar_nombre: casilla,
  }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { error } = await supabase.from("testimonios").insert(v.data);
  if (error) return { ok: false, mensaje: "No se pudo enviar. Tu texto sigue aquí, vuelve a intentarlo." };
  refresh();
  return { ok: true, mensaje: "Gracias por compartir. Un editor lo revisará antes de publicarlo para la congregación." };
}

export async function eliminarTestimonio(testimonioId: string): Promise<Resultado> {
  if (!(await miembroActivo())) return SIN_SESION;
  const supabase = await crearCliente();
  const { data, error } = await supabase.from("testimonios").delete().eq("id", testimonioId).select("id");
  if (error || !data?.length) return { ok: false, mensaje: "No se pudo eliminar el testimonio." };
  refresh();
  return { ok: true, mensaje: "Testimonio eliminado." };
}
