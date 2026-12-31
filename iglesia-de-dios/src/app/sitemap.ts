import type { MetadataRoute } from "next";
import { obtenerDocumentos, obtenerPredicaciones } from "@/lib/datos/publico";
import { SITIO_URL } from "@/lib/entorno";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [predicaciones, documentos] = await Promise.all([obtenerPredicaciones(), obtenerDocumentos()]);
  const paginas = ["", "/nosotros", "/eventos", "/predicaciones", "/biblioteca", "/privacidad"];
  return [
    ...paginas.map((p) => ({ url: SITIO_URL + p })),
    ...predicaciones.filter((p) => !p.es_ejemplo).map((p) => ({ url: `${SITIO_URL}/predicaciones/${p.id}` })),
    ...documentos.filter((d) => !d.es_ejemplo && d.contenido).map((d) => ({ url: `${SITIO_URL}/biblioteca/${d.id}` })),
  ];
}
