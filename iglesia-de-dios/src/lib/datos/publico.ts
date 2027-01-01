import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  DOCUMENTOS_EJEMPLO, EVENTOS_EJEMPLO, PREDICACIONES_EJEMPLO,
} from "@/lib/contenido-ejemplo";
import { SUPABASE_LISTO } from "@/lib/entorno";
import { claveDia, desdeCampoLocal } from "@/lib/fechas";
import { crearClientePublico } from "@/lib/supabase/servidor";
import type { Configuracion, Documento, Evento, Predicacion } from "@/lib/tipos";

/*
 * Lecturas públicas, compartidas entre visitantes. Usan un cliente anónimo, de
 * modo que la RLS garantiza que aquí nunca entra contenido privado. Cada una
 * lleva una etiqueta que las acciones de administración invalidan al guardar.
 */

const CONFIG_INICIAL: Configuracion = {
  nombre_congregacion: null, direccion: null, mapa_url: null, telefono: null, whatsapp: null, correo: null,
  horarios: null, presentacion: null, pastor_nombre: null, pastor_mensaje: null, pastor_foto: null,
  facebook_url: null, youtube_url: null, instagram_url: null, transmision_url: null, en_vivo: false,
  versiculo_texto: "Crezcamos en todas cosas en aquel que es la cabeza, a saber, Cristo.",
  versiculo_cita: "Efesios 4:15",
  aprobar_registros: true,
};

function falla(que: string, error: { message: string } | null) {
  if (error) throw new Error(`No se pudo cargar ${que}: ${error.message}`);
}

const diaRelativo = (dias: number) => claveDia(new Date(Date.now() + dias * 86_400_000));

export async function obtenerConfiguracion(): Promise<Configuracion> {
  "use cache";
  cacheLife("minutes");
  cacheTag("configuracion");
  if (!SUPABASE_LISTO) return CONFIG_INICIAL;
  const { data, error } = await crearClientePublico().from("configuracion").select("*").single<Configuracion>();
  falla("la configuración", error);
  return data ?? CONFIG_INICIAL;
}

/** Eventos públicos desde el mes pasado en adelante. */
export async function obtenerEventos(): Promise<Evento[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("eventos");
  if (!SUPABASE_LISTO) {
    const alSabado = 6 - new Date(`${diaRelativo(0)}T12:00:00Z`).getUTCDay();
    return EVENTOS_EJEMPLO.map((e, i) => ({ e: { ...e, dia: e.dia + (e.sabado ? alSabado : 0) }, i })).sort((a, b) => a.e.dia - b.e.dia).map(({ e, i }) => ({
      id: `ejemplo-${i}`, titulo: e.titulo, descripcion: e.descripcion, tipo: e.tipo,
      inicio: desdeCampoLocal(`${diaRelativo(e.dia)}T${e.desde}`),
      fin: e.hasta ? desdeCampoLocal(`${diaRelativo(e.dia)}T${e.hasta}`) : null,
      todo_el_dia: Boolean(e.todo_el_dia), lugar: null, enlace: null, publico: true, publicado: true, es_ejemplo: true,
    }));
  }
  const desde = new Date(Date.now() - 45 * 86_400_000).toISOString();
  const { data, error } = await crearClientePublico().from("eventos").select("*").gte("inicio", desde).order("inicio").limit(300);
  falla("el calendario", error);
  return data as Evento[];
}

/** Clave del día de hoy en la zona de la iglesia, renovada cada pocos minutos. */
export async function obtenerHoy(): Promise<{ clave: string; instante: string }> {
  "use cache";
  cacheLife("minutes");
  const ahora = new Date();
  return { clave: claveDia(ahora), instante: ahora.toISOString() };
}

export async function obtenerPredicaciones(): Promise<Predicacion[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("predicaciones");
  if (!SUPABASE_LISTO) {
    return PREDICACIONES_EJEMPLO.map((p, i) => ({
      id: `ejemplo-${i}`, titulo: p.titulo, predicador: null, pasaje: p.pasaje, serie: p.serie, descripcion: p.descripcion,
      fecha: diaRelativo(-p.diasAtras), video_url: null, archivo_ruta: null, publico: true, publicado: true, es_ejemplo: true,
    }));
  }
  const { data, error } = await crearClientePublico().from("predicaciones").select("*").order("fecha", { ascending: false }).limit(300);
  falla("las predicaciones", error);
  return data as Predicacion[];
}

export async function obtenerDocumentos(): Promise<Documento[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("documentos");
  if (!SUPABASE_LISTO) {
    return DOCUMENTOS_EJEMPLO.filter((d) => d.publico).map((d, i) => ({
      id: `ejemplo-${i}`, titulo: d.titulo, descripcion: d.descripcion, categoria: d.categoria, grupo: d.grupo ?? "general", contenido: d.contenido ?? null,
      enlace: d.enlace ?? null, archivo_ruta: null, archivo_nombre: null, archivo_tamano: null, publico: true, publicado: true,
      es_ejemplo: true, creado_en: new Date().toISOString(),
    }));
  }
  const { data, error } = await crearClientePublico().from("documentos").select("*").order("creado_en", { ascending: false }).limit(500);
  falla("la biblioteca", error);
  return data as Documento[];
}
