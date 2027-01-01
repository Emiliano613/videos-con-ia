import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gestor, type Fila } from "@/components/admin/gestor";
import { EncabezadoPagina } from "@/components/ui/piezas";
import { ENTIDADES, type NombreEntidad } from "@/lib/admin/entidades";
import { fechaCorta, fechaLarga, horario } from "@/lib/fechas";
import { exigirRol } from "@/lib/sesion";
import { crearCliente } from "@/lib/supabase/servidor";
import { CATEGORIAS, GRUPOS, TIPOS_EVENTO, type Anuncio, type Documento, type Evento, type Predicacion } from "@/lib/tipos";

type Props = { params: Promise<{ entidad: string }> };
const valida = (e: string): e is NombreEntidad => Object.hasOwn(ENTIDADES, e);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { entidad } = await params;
  return { title: valida(entidad) ? ENTIDADES[entidad].titulo : "No encontrado" };
}

const ORDEN = { anuncios: "creado_en", eventos: "inicio", predicaciones: "fecha", documentos: "creado_en" } as const;
const DETALLE: { [K in NombreEntidad]: (f: never) => string } = {
  anuncios: (a: Anuncio) => `${fechaCorta(a.creado_en)}${a.expira_en ? `, visible hasta el ${fechaCorta(a.expira_en)}` : ""}`,
  eventos: (e: Evento) => `${TIPOS_EVENTO[e.tipo]}, ${fechaLarga(e.inicio)}, ${horario(e)}`,
  predicaciones: (p: Predicacion) => [fechaCorta(p.fecha), p.predicador, p.pasaje, !p.video_url && !p.archivo_ruta && "sin video"].filter(Boolean).join(", "),
  documentos: (d: Documento) => [GRUPOS[d.grupo], CATEGORIAS[d.categoria], fechaCorta(d.creado_en), d.archivo_nombre].filter(Boolean).join(", "),
};

export default async function PaginaContenido({ params }: Props) {
  await exigirRol("editor", "admin");
  const { entidad } = await params;
  if (!valida(entidad)) notFound();
  const def = ENTIDADES[entidad];
  const { data, error } = await (await crearCliente()).from(entidad).select("*").order(ORDEN[entidad], { ascending: false }).limit(500);
  if (error) throw new Error(`No se pudo cargar ${def.titulo}: ${error.message}`);
  const filas = data.map((f): Fila => ({
    id: f.id, titulo: f.titulo, detalle: DETALLE[entidad](f as never), publicado: f.publicado, publico: f.publico ?? null, es_ejemplo: f.es_ejemplo, valores: f,
  }));
  return (
    <>
      <EncabezadoPagina titulo={def.titulo}>{def.descripcion}</EncabezadoPagina>
      <Gestor key={entidad} entidad={entidad} def={def} filas={filas} />
    </>
  );
}
