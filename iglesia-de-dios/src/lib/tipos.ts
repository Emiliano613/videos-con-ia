export type Rol = "miembro" | "lider" | "editor" | "admin";
export type EstadoCuenta = "pendiente" | "activo" | "suspendido";
export type TipoEvento = "culto" | "reunion" | "campana" | "ayuno" | "conferencia" | "especial";
export type CategoriaDocumento = "estudio" | "documento" | "reflexion" | "grupo" | "predicacion" | "recurso";
export type GrupoIglesia = "general" | "parvulos" | "adolescentes" | "jovenes" | "varones" | "femenil" | "adultos_mayores";
export type Visibilidad = "privada" | "lideres";
export type EstadoPeticion = "recibida" | "en_oracion" | "respondida" | "cerrada";
export type EstadoTestimonio = "pendiente" | "aprobado" | "rechazado";

export interface Configuracion {
  nombre_congregacion: string | null;
  direccion: string | null;
  mapa_url: string | null;
  telefono: string | null;
  whatsapp: string | null;
  correo: string | null;
  horarios: string | null;
  presentacion: string | null;
  pastor_nombre: string | null;
  pastor_mensaje: string | null;
  pastor_foto: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  instagram_url: string | null;
  transmision_url: string | null;
  en_vivo: boolean;
  versiculo_texto: string;
  versiculo_cita: string;
  aprobar_registros: boolean;
}

export interface AjustesAsistente {
  activo: boolean;
  limite_diario: number;
  notas: string | null;
}

export interface Perfil {
  id: string;
  nombre: string;
  correo: string;
  telefono: string | null;
  acerca: string | null;
  rol: Rol;
  estado: EstadoCuenta;
  creado_en: string;
}

export interface Anuncio {
  id: string;
  titulo: string;
  contenido: string;
  importante: boolean;
  publicado: boolean;
  expira_en: string | null;
  es_ejemplo: boolean;
  creado_en: string;
}

export interface Evento {
  id: string;
  titulo: string;
  descripcion: string | null;
  tipo: TipoEvento;
  inicio: string;
  fin: string | null;
  todo_el_dia: boolean;
  lugar: string | null;
  enlace: string | null;
  publico: boolean;
  publicado: boolean;
  es_ejemplo: boolean;
}

export interface Predicacion {
  id: string;
  titulo: string;
  predicador: string | null;
  pasaje: string | null;
  serie: string | null;
  descripcion: string | null;
  fecha: string;
  video_url: string | null;
  archivo_ruta: string | null;
  publico: boolean;
  publicado: boolean;
  es_ejemplo: boolean;
}

export interface Documento {
  id: string;
  titulo: string;
  descripcion: string | null;
  categoria: CategoriaDocumento;
  grupo: GrupoIglesia;
  contenido: string | null;
  enlace: string | null;
  archivo_ruta: string | null;
  archivo_nombre: string | null;
  archivo_tamano: number | null;
  publico: boolean;
  publicado: boolean;
  es_ejemplo: boolean;
  creado_en: string;
}

export interface Respuesta {
  id: string;
  autor_nombre: string;
  mensaje: string;
  creado_en: string;
}

export interface Peticion {
  id: string;
  folio: number;
  usuario_id: string;
  autor_nombre: string;
  asunto: string;
  contenido: string;
  visibilidad: Visibilidad;
  estado: EstadoPeticion;
  creado_en: string;
  respuestas_peticion: Respuesta[];
}

export interface Testimonio {
  id: string;
  titulo: string;
  contenido: string;
  autor_nombre: string;
  es_ejemplo: boolean;
  creado_en: string;
  estado?: EstadoTestimonio;
}

export interface Estadisticas {
  miembros_activos: number;
  cuentas_pendientes: number;
  eventos_proximos: number;
  predicaciones: number;
  documentos: number;
  testimonios_pendientes: number;
  peticiones_compartidas: number;
  uso_diario: { dia: string; visitas: number; predicaciones: number; descargas: number }[];
  mas_vistas: { titulo: string; total: number }[];
}

export const TIPOS_EVENTO: Record<TipoEvento, string> = {
  culto: "Culto",
  reunion: "Reunión",
  campana: "Campaña",
  ayuno: "Ayuno",
  conferencia: "Conferencia",
  especial: "Actividad especial",
};

export const CATEGORIAS: Record<CategoriaDocumento, string> = {
  estudio: "Estudios bíblicos",
  documento: "Documentos",
  reflexion: "Reflexiones",
  grupo: "Material para grupos",
  predicacion: "Predicaciones",
  recurso: "Recursos",
};

/** En el orden en que se muestran. */
export const GRUPOS: Record<GrupoIglesia, string> = {
  parvulos: "Párvulos",
  adolescentes: "Adolescentes",
  jovenes: "Jóvenes",
  varones: "Varones",
  femenil: "Femenil",
  adultos_mayores: "Adultos mayores",
  general: "General",
};

export const ESTADOS_PETICION: Record<EstadoPeticion, string> = {
  recibida: "Recibida",
  en_oracion: "En oración",
  respondida: "Respondida",
  cerrada: "Cerrada",
};

export const ROLES: Record<Rol, string> = {
  miembro: "Miembro",
  lider: "Líder de oración",
  editor: "Editor",
  admin: "Administrador",
};

/** Resultado común de los formularios que se envían al servidor. */
export interface Resultado {
  ok: boolean;
  mensaje?: string;
  errores?: Record<string, string>;
  folio?: number;
}
