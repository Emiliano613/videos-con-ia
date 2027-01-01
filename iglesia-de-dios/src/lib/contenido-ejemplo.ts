/**
 * Contenido de EJEMPLO. No describe horarios, personas ni actividades reales.
 *
 * Se usa en dos lugares:
 *   1. Como respaldo del sitio público cuando Supabase aún no está conectado.
 *   2. Para generar supabase/seed.sql (npm run db:semilla).
 *
 * Todo lleva es_ejemplo = true, así que la interfaz lo etiqueta y un
 * administrador puede borrarlo de una sola vez en Ajustes.
 *
 * Las citas bíblicas son de la Reina-Valera 1909 (dominio público) con ortografía actualizada.
 */
import type { CategoriaDocumento, GrupoIglesia, TipoEvento } from "./tipos.ts";

export interface EventoEjemplo {
  titulo: string;
  tipo: TipoEvento;
  /** Días a partir de hoy, y hora local de inicio y fin. Con "sabado" se cuenta desde el próximo sábado. */
  dia: number;
  sabado?: boolean;
  desde: string;
  hasta: string | null;
  todo_el_dia?: boolean;
  descripcion: string;
}

export const EVENTOS_EJEMPLO: EventoEjemplo[] = [
  { titulo: "Culto de adoración", tipo: "culto", sabado: true, dia: 0, desde: "10:00", hasta: "12:00", descripcion: "Evento de ejemplo. Aquí aparecerá la descripción del culto: quién lo dirige, qué llevar y a quién preguntar si es tu primera visita." },
  { titulo: "Estudio bíblico en grupo", tipo: "reunion", dia: 3, desde: "19:00", hasta: "20:30", descripcion: "Evento de ejemplo. Puedes usar esta descripción para indicar el tema, la lectura previa y el material de la Biblioteca que se usará." },
  { titulo: "Ayuno congregacional", tipo: "ayuno", dia: 6, desde: "00:00", hasta: null, todo_el_dia: true, descripcion: "Evento de ejemplo. Aquí se explicará el motivo del ayuno y la hora en que la congregación se reúne para orar y entregarlo." },
  { titulo: "Reunión de jóvenes", tipo: "reunion", dia: 9, desde: "18:00", hasta: "20:00", descripcion: "Evento de ejemplo para mostrar cómo se verá una reunión de grupo en el calendario." },
  { titulo: "Conferencia para familias", tipo: "conferencia", dia: 15, desde: "17:00", hasta: "19:30", descripcion: "Evento de ejemplo. Una conferencia puede incluir un enlace de transmisión o de registro." },
  { titulo: "Campaña de evangelismo", tipo: "campana", dia: 22, desde: "18:30", hasta: "21:00", descripcion: "Evento de ejemplo. Las campañas de varios días se pueden registrar con fecha de inicio y de fin." },
  { titulo: "Convivencia de la congregación", tipo: "especial", dia: 29, desde: "11:00", hasta: "15:00", descripcion: "Evento de ejemplo para actividades especiales: aniversarios, comidas, bautismos o retiros." },
];

export const PREDICACIONES_EJEMPLO = [
  { titulo: "Hasta que todos lleguemos", pasaje: "Efesios 4:11-16", serie: "Unidos en fe", diasAtras: 5, descripcion: "Predicación de ejemplo. Aquí irá un resumen del mensaje, sus puntos principales y las lecturas que lo acompañan." },
  { titulo: "Habitar juntos en unidad", pasaje: "Salmo 133", serie: "Unidos en fe", diasAtras: 12, descripcion: "Predicación de ejemplo sobre el salmo de la unidad entre hermanos." },
  { titulo: "La oración que sostiene", pasaje: "Santiago 5:13-18", serie: "Vida de oración", diasAtras: 19, descripcion: "Predicación de ejemplo sobre orar unos por otros." },
  { titulo: "Un día para descansar en Él", pasaje: "Isaías 58:13-14", serie: null, diasAtras: 26, descripcion: "Predicación de ejemplo sobre el deleite del séptimo día." },
  { titulo: "Lámpara a mis pies", pasaje: "Salmo 119:105", serie: "La Palabra", diasAtras: 33, descripcion: "Predicación de ejemplo sobre la lectura diaria de la Escritura." },
];

export const ANUNCIOS_EJEMPLO = [
  { titulo: "Bienvenidos a Mi Iglesia", importante: true, contenido: "Este es un aviso de ejemplo. Aquí la congregación recibirá los comunicados de sus líderes: cambios de horario, necesidades y buenas noticias." },
  { titulo: "Completa tu perfil", importante: false, contenido: "Aviso de ejemplo. Agrega tu teléfono en la sección Perfil para que los administradores puedan contactarte." },
];

export const DOCUMENTOS_EJEMPLO: {
  titulo: string; categoria: CategoriaDocumento; grupo?: GrupoIglesia; publico: boolean; descripcion: string; contenido?: string; enlace?: string;
}[] = [
  {
    titulo: "Creciendo en Cristo: Efesios 4:1-16",
    categoria: "estudio",
    publico: true,
    descripcion: "Guía de estudio en cuatro partes con preguntas para responder a solas o en familia.",
    contenido: `Lee Efesios 4:1-16 completo antes de empezar. Si estudias en familia, túrnense para leer en voz alta.

## Un llamado que se camina (versículos 1 al 3)

Pablo escribe desde la prisión y pide andar "con toda humildad y mansedumbre, con paciencia soportando los unos a los otros en amor". La unidad no se presenta como algo que fabricamos, sino como algo que el Espíritu da y nosotros guardamos.

- ¿Cuál de esas actitudes te cuesta más en tu casa? ¿Y en la congregación?
- ¿Qué diferencia hay entre crear la unidad y guardarla?

## Siete veces "uno" (versículos 4 al 6)

Un cuerpo, un Espíritu, una esperanza, un Señor, una fe, un bautismo, un Dios y Padre de todos. Marca cada "uno" en tu Biblia.

- ¿Cuál de estos te recuerda con más fuerza lo que tienes en común con tus hermanos?

## Dones para edificar (versículos 7 al 13)

Los dones no son para distinguir a quien los recibe, sino "para edificación del cuerpo de Cristo; hasta que todos lleguemos a la unidad de la fe".

- Escribe un don que hayas visto en otra persona de la iglesia y díselo esta semana.

## La verdad en amor (versículos 14 al 16)

"Siguiendo la verdad en amor, crezcamos en todas cosas en aquel que es la cabeza, a saber, Cristo."

- ¿Qué pasa cuando hay verdad sin amor? ¿Y amor sin verdad?
- Termina orando por una persona concreta con la que necesitas crecer en unidad.`,
  },
  {
    titulo: "Los hermanos juntos en uno",
    categoria: "reflexion",
    publico: true,
    descripcion: "Una lectura breve del Salmo 133 para comenzar el día.",
    contenido: `"¡Mirad cuán bueno y cuán delicioso es habitar los hermanos igualmente en uno!" (Salmo 133:1)

David no dice que la unidad sea solamente correcta. Dice que es buena y también deliciosa. Hay deberes que cumplimos por obligación, y hay cosas buenas que además se disfrutan. La comunión entre hermanos es de las segundas.

El salmo la compara con el aceite que desciende y con el rocío del Hermón que baja sobre los montes de Sion. En las dos imágenes la bendición viene de arriba. Nadie produce rocío: amanece y ya está ahí.

Hoy, antes de pedir algo, agradece por nombre a tres personas de tu congregación.`,
  },
  {
    titulo: "Orar unos por otros: guía para grupos",
    categoria: "grupo",
    grupo: "jovenes",
    publico: false,
    descripcion: "Una reunión de cuarenta minutos sobre Santiago 5:16, lista para dirigir.",
    contenido: `Esta guía es para quien dirige un grupo pequeño. Está pensada para cuarenta minutos.

## Para empezar (5 minutos)

Pregunta: ¿recuerdas una ocasión en que supiste que alguien estaba orando por ti?

## Lectura (10 minutos)

Lean Santiago 5:13-18. Después lean de nuevo el versículo 16: "Confesaos vuestras faltas unos a otros, y rogad los unos por los otros, para que seáis sanos; la oración del justo, obrando eficazmente, puede mucho."

## Conversación (15 minutos)

- ¿Qué hace difícil contarle a otro lo que necesitamos?
- ¿Cómo podemos cuidar lo que se comparte en este grupo?

## Oración (10 minutos)

En parejas, cada uno comparte una sola petición y el otro ora por ella en voz alta. Recuerden: lo que se comparte aquí se queda aquí.`,
  },
  { titulo: "La Biblia en línea (YouVersion)", categoria: "recurso", publico: true, descripcion: "Lee y escucha la Biblia en español en varias versiones. Sitio externo, sugerido como ejemplo.", enlace: "https://www.bible.com/es" },
  { titulo: "BibleProject en español", categoria: "recurso", grupo: "adolescentes", publico: true, descripcion: "Videos animados que explican libros y temas de la Biblia. Sitio externo, sugerido como ejemplo.", enlace: "https://bibleproject.com/espanol/" },
  { titulo: "Buscador de pasajes (Bible Gateway)", categoria: "recurso", publico: true, descripcion: "Busca palabras y compara versiones de un mismo pasaje. Sitio externo, sugerido como ejemplo.", enlace: "https://www.biblegateway.com/?language=es" },
];

export const TESTIMONIOS_EJEMPLO = [
  { titulo: "Así se verá un testimonio", autor_nombre: "Testimonio de ejemplo", contenido: "Este texto es un ejemplo, no el testimonio de una persona real. Cuando un hermano envíe el suyo y un editor lo apruebe, aparecerá aquí para animar a la congregación." },
];
