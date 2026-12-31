import "server-only";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { cache } from "react";
import { SUPABASE_LISTO } from "@/lib/entorno";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Perfil, Rol } from "@/lib/tipos";

/** Perfil de quien visita, o null. Se consulta una sola vez por petición. */
export const obtenerPerfil = cache(async (): Promise<Perfil | null> => {
  if (!SUPABASE_LISTO) {
    await io(); // sin base conectada también se decide por petición, no al compilar
    return null;
  }
  const supabase = await crearCliente();
  const { data: sesion } = await supabase.auth.getClaims();
  const id = sesion?.claims?.sub;
  if (!id) return null;
  const { data, error } = await supabase
    .from("perfiles")
    .select("id, nombre, correo, telefono, acerca, rol, estado, creado_en")
    .eq("id", id)
    .maybeSingle<Perfil>();
  if (error) throw new Error(`No se pudo leer el perfil: ${error.message}`);
  return data;
});

/** Exige sesión iniciada con cuenta activa. */
export async function exigirMiembro(): Promise<Perfil> {
  const perfil = await obtenerPerfil();
  if (!perfil) redirect("/acceso");
  if (perfil.estado !== "activo") redirect("/cuenta-en-revision");
  return perfil;
}

/** Exige uno de los roles indicados; si no lo tiene, vuelve al portal. */
export async function exigirRol(...roles: Rol[]): Promise<Perfil> {
  const perfil = await exigirMiembro();
  if (!roles.includes(perfil.rol)) redirect("/mi-iglesia");
  return perfil;
}
