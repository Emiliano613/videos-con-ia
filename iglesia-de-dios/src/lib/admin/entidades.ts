import { CATEGORIAS, GRUPOS, TIPOS_EVENTO } from "@/lib/tipos";

/** Definición de los formularios de administración. La validación vive en lib/acciones/admin.ts. */
export type NombreEntidad = "anuncios" | "eventos" | "predicaciones" | "documentos";

export interface Campo {
  nombre: string;
  etiqueta: string;
  tipo: "texto" | "area" | "seleccion" | "fecha" | "fechahora" | "casilla" | "enlace" | "archivo";
  requerido?: boolean;
  ayuda?: string;
  opciones?: Record<string, string>;
  acepta?: string;
  filas?: number;
  porDefecto?: string | boolean;
  medio?: boolean;
}

export interface Entidad {
  titulo: string;
  singular: string;
  nuevo: string;
  descripcion: string;
  vacio: string;
  campos: Campo[];
}

const PUBLICADO: Campo = { nombre: "publicado", etiqueta: "Publicado", tipo: "casilla", porDefecto: true, ayuda: "Si lo desactivas queda como borrador." };
const PUBLICO: Campo = { nombre: "publico", etiqueta: "Visible para todos", tipo: "casilla", porDefecto: true, ayuda: "Si lo desactivas, solo lo ven los miembros con cuenta activa." };

export const ENTIDADES: Record<NombreEntidad, Entidad> = {
  anuncios: {
    titulo: "Anuncios",
    singular: "anuncio",
    nuevo: "Nuevo anuncio",
    descripcion: "Los anuncios solo aparecen dentro de Mi Iglesia.",
    vacio: "Todavía no hay anuncios. Publica el primero para que la congregación lo vea en su panel.",
    campos: [
      { nombre: "titulo", etiqueta: "Título", tipo: "texto", requerido: true },
      { nombre: "contenido", etiqueta: "Mensaje", tipo: "area", requerido: true, filas: 6 },
      { nombre: "expira_en", etiqueta: "Mostrar hasta", tipo: "fecha", ayuda: "Déjalo vacío para que no caduque." },
      { nombre: "importante", etiqueta: "Marcar como importante", tipo: "casilla", ayuda: "Aparece primero y destacado." },
      PUBLICADO,
    ],
  },
  eventos: {
    titulo: "Eventos",
    singular: "evento",
    nuevo: "Nuevo evento",
    descripcion: "Alimentan el calendario público y el de los miembros.",
    vacio: "El calendario está vacío. Crea el primer evento.",
    campos: [
      { nombre: "titulo", etiqueta: "Título", tipo: "texto", requerido: true },
      { nombre: "tipo", etiqueta: "Tipo", tipo: "seleccion", opciones: TIPOS_EVENTO, requerido: true, medio: true },
      { nombre: "lugar", etiqueta: "Lugar", tipo: "texto", medio: true },
      { nombre: "inicio", etiqueta: "Empieza", tipo: "fechahora", requerido: true, medio: true },
      { nombre: "fin", etiqueta: "Termina", tipo: "fechahora", medio: true },
      { nombre: "todo_el_dia", etiqueta: "Dura todo el día", tipo: "casilla" },
      { nombre: "descripcion", etiqueta: "Descripción", tipo: "area", filas: 4 },
      { nombre: "enlace", etiqueta: "Enlace", tipo: "enlace", ayuda: "Transmisión, registro o mapa." },
      PUBLICO,
      PUBLICADO,
    ],
  },
  predicaciones: {
    titulo: "Predicaciones",
    singular: "predicación",
    nuevo: "Nueva predicación",
    descripcion: "Agrega un enlace de YouTube o Facebook, o sube el archivo.",
    vacio: "Aún no hay predicaciones. Agrega la primera con su enlace de YouTube o Facebook.",
    campos: [
      { nombre: "titulo", etiqueta: "Título", tipo: "texto", requerido: true },
      { nombre: "predicador", etiqueta: "Predicador", tipo: "texto", medio: true },
      { nombre: "fecha", etiqueta: "Fecha", tipo: "fecha", requerido: true, medio: true },
      { nombre: "pasaje", etiqueta: "Pasaje bíblico", tipo: "texto", medio: true },
      { nombre: "serie", etiqueta: "Serie", tipo: "texto", medio: true },
      { nombre: "video_url", etiqueta: "Enlace del video", tipo: "enlace", ayuda: "De YouTube o Facebook." },
      { nombre: "archivo", etiqueta: "O sube el video o audio", tipo: "archivo", acepta: "video/mp4,video/webm,audio/mpeg,audio/mp4,audio/ogg", ayuda: "MP4, WebM, MP3, M4A u OGG de hasta 50 MB." },
      { nombre: "descripcion", etiqueta: "Descripción", tipo: "area", filas: 4 },
      PUBLICO,
      PUBLICADO,
    ],
  },
  documentos: {
    titulo: "Biblioteca",
    singular: "documento",
    nuevo: "Nuevo documento",
    descripcion: "Estudios, reflexiones, archivos y enlaces, divididos por grupo.",
    vacio: "La biblioteca está vacía. Sube un PDF o escribe una reflexión.",
    campos: [
      { nombre: "titulo", etiqueta: "Título", tipo: "texto", requerido: true },
      { nombre: "grupo", etiqueta: "Grupo", tipo: "seleccion", opciones: GRUPOS, requerido: true, medio: true, ayuda: "Elige General si es para toda la iglesia." },
      { nombre: "categoria", etiqueta: "Tipo de material", tipo: "seleccion", opciones: CATEGORIAS, requerido: true, medio: true },
      { nombre: "descripcion", etiqueta: "Descripción breve", tipo: "area", filas: 2 },
      { nombre: "archivo", etiqueta: "Archivo", tipo: "archivo", acepta: ".pdf,.doc,.docx,.ppt,.pptx,.epub,.txt,.jpg,.jpeg,.png,.webp,.mp3", ayuda: "PDF, Word, PowerPoint, EPUB, imagen o MP3 de hasta 50 MB." },
      { nombre: "contenido", etiqueta: "Texto para leer en línea", tipo: "area", filas: 10, ayuda: "Usa ## al inicio de una línea para un subtítulo y - para una lista." },
      { nombre: "enlace", etiqueta: "Enlace externo", tipo: "enlace" },
      { ...PUBLICO, porDefecto: false },
      PUBLICADO,
    ],
  },
};
