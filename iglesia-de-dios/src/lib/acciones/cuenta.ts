"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { SITIO_URL, SUPABASE_LISTO } from "@/lib/entorno";
import { casilla, erroresDe, opcional, rutaInterna, texto } from "@/lib/formularios";
import { obtenerPerfil } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import type { Resultado } from "@/lib/tipos";

const SIN_CONEXION: Resultado = { ok: false, mensaje: "El portal todavía no está conectado a su base de datos. Consulta la guía de instalación." };
const correo = z.string().trim().toLowerCase().pipe(z.email("Escribe un correo válido."));
const contrasena = z.string().min(8, "Usa al menos 8 caracteres.").max(72, "Máximo 72 caracteres.");

function mensajeAuth(codigo: string | undefined) {
  switch (codigo) {
    case "invalid_credentials": return "El correo o la contraseña no coinciden.";
    case "email_not_confirmed": return "Aún no confirmas tu correo. Busca el mensaje que te enviamos y abre el enlace.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit": return "Hubo demasiados intentos seguidos. Espera unos minutos y vuelve a probar.";
    // No confirma que la cuenta exista: pertenecer a la congregación es un dato privado.
    case "email_exists":
    case "user_already_exists": return "No pudimos crear la cuenta con ese correo. Si ya tienes una, entra o recupera tu contraseña.";
    case "email_address_invalid": return "Ese correo no parece válido. Revísalo.";
    case "email_address_not_authorized": return "Todavía no podemos enviar correos a esa dirección. Avisa a los responsables del sitio.";
    case "weak_password": return "Esa contraseña es muy fácil de adivinar. Prueba con una más larga.";
    case "same_password": return "La contraseña nueva debe ser distinta de la anterior.";
    case "signup_disabled": return "Los registros están cerrados por ahora.";
    default: return "No pudimos completar la operación. Vuelve a intentarlo en un momento.";
  }
}

export async function iniciarSesion(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!SUPABASE_LISTO) return SIN_CONEXION;
  const v = z.object({ correo, contrasena: z.string().min(1, "Escribe tu contraseña.") }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { error } = await supabase.auth.signInWithPassword({ email: v.data.correo, password: v.data.contrasena });
  if (error) return { ok: false, mensaje: mensajeAuth(error.code) };
  redirect(rutaInterna(form.get("siguiente")));
}

export async function registrarse(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!SUPABASE_LISTO) return SIN_CONEXION;
  const v = z.object({
    nombre: texto(2, 120, "Escribe tu nombre."),
    correo,
    contrasena,
    privacidad: casilla.refine((x) => x, "Necesitamos tu consentimiento para crear la cuenta."),
  }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { data, error } = await supabase.auth.signUp({
    email: v.data.correo,
    password: v.data.contrasena,
    options: {
      data: { nombre: v.data.nombre, acepta_privacidad: "true" },
      emailRedirectTo: `${SITIO_URL}/auth/confirmar`,
    },
  });
  if (error) return { ok: false, mensaje: mensajeAuth(error.code) };
  if (data.session) redirect("/mi-iglesia");
  return { ok: true, mensaje: `Enviamos un enlace a ${v.data.correo}. Ábrelo para confirmar que el correo es tuyo.` };
}

export async function pedirRecuperacion(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!SUPABASE_LISTO) return SIN_CONEXION;
  const v = z.object({ correo }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { error } = await supabase.auth.resetPasswordForEmail(v.data.correo, {
    redirectTo: `${SITIO_URL}/auth/confirmar?siguiente=/restablecer`,
  });
  if (error) return { ok: false, mensaje: mensajeAuth(error.code) };
  // Misma respuesta exista o no la cuenta, para no revelar quién es miembro.
  return { ok: true, mensaje: "Si ese correo tiene una cuenta, recibirás un enlace para elegir una contraseña nueva." };
}

export async function cambiarContrasena(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (!SUPABASE_LISTO) return SIN_CONEXION;
  const v = z.object({ contrasena, repetir: z.string() })
    .refine((d) => d.contrasena === d.repetir, { path: ["repetir"], message: "Las contraseñas no son iguales." })
    .safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { ok: false, mensaje: "El enlace venció. Pide uno nuevo desde la pantalla de acceso." };
  const { error } = await supabase.auth.updateUser({ password: v.data.contrasena });
  if (error) return { ok: false, mensaje: mensajeAuth(error.code) };
  return { ok: true, mensaje: "Tu contraseña quedó actualizada." };
}

export async function cerrarSesion() {
  if (SUPABASE_LISTO) await (await crearCliente()).auth.signOut({ scope: "local" });
  redirect("/");
}

export async function guardarPerfil(_: Resultado | null, form: FormData): Promise<Resultado> {
  const perfil = await obtenerPerfil();
  if (!perfil) return { ok: false, mensaje: "Tu sesión terminó. Vuelve a entrar." };
  const v = z.object({
    nombre: texto(2, 120, "Escribe tu nombre."),
    telefono: opcional(30).refine((t) => !t || /^[\d\s()+-]{7,}$/.test(t), "Escribe un teléfono válido o déjalo vacío."),
    acerca: opcional(500),
  }).safeParse(Object.fromEntries(form));
  if (!v.success) return erroresDe(v.error);
  const supabase = await crearCliente();
  const { error } = await supabase.from("perfiles").update(v.data).eq("id", perfil.id);
  if (error) return { ok: false, mensaje: "No se guardó tu perfil. Vuelve a intentarlo." };
  refresh();
  return { ok: true, mensaje: "Perfil guardado." };
}

export async function eliminarCuenta(_: Resultado | null, form: FormData): Promise<Resultado> {
  if (String(form.get("confirmar")).trim().toUpperCase() !== "ELIMINAR") {
    return { ok: false, errores: { confirmar: "Escribe ELIMINAR para confirmar." } };
  }
  const supabase = await crearCliente();
  const { error } = await supabase.rpc("eliminar_mi_cuenta");
  if (error) {
    return {
      ok: false,
      mensaje: error.message.includes("ultimo_admin")
        ? "Eres el único administrador. Nombra a otro antes de eliminar tu cuenta."
        : "No se pudo eliminar la cuenta. Vuelve a intentarlo.",
    };
  }
  await supabase.auth.signOut({ scope: "local" });
  redirect("/?cuenta=eliminada");
}
