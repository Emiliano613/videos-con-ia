import { z } from "zod";

export const MAX_PREGUNTA = 1500;
/** Mensajes de la conversación que se envían como contexto. Impar: empieza y termina con quien pregunta. */
export const MAX_MENSAJES = 9;
/** De las respuestas anteriores basta una parte: el modelo tiene poco espacio y la cuota gratis se cuida. */
const MAX_RESPUESTA = 2000;

export interface MensajeChat { autor: "yo" | "asistente"; texto: string }

export const esquemaConversacion = z.object({
  mensajes: z.array(z.discriminatedUnion("autor", [
    z.object({ autor: z.literal("yo"), texto: z.string().trim().min(1).max(MAX_PREGUNTA) }),
    z.object({ autor: z.literal("asistente"), texto: z.string().trim().min(1).max(MAX_RESPUESTA) }),
  ])).min(1).max(MAX_MENSAJES).refine((m) => m.length % 2 === 1 && m.every((x, i) => x.autor === (i % 2 ? "asistente" : "yo")), "Los turnos deben alternarse."),
});

/** Últimos turnos completos que caben en el contexto. */
export const recientes = (m: MensajeChat[]): MensajeChat[] =>
  m.slice(-MAX_MENSAJES).map((x) => (x.autor === "asistente" ? { ...x, texto: x.texto.slice(0, MAX_RESPUESTA) } : x));

/**
 * Señales de peligro en lo que escribe la persona. El aviso de ayuda que activan es fijo:
 * aparece aunque el asistente falle, se equivoque o haya llegado al límite. Mejor de más que de menos.
 */
const PELIGRO = [
  /suicid/, /quit\w* la vida/, /matarme|me (quiero|voy a|quisiera) matar/, /(no quiero|ya no quiero|sin ganas de|no tengo ganas de) (seguir )?vivi/, /(quiero|quisiera|prefiero|me quiero|deseo) morir/,
  /(hacerme|haciendome|me hago|me hice) dano/, /(cortarme|lastimarme|me corto|me lastimo)/, /abus(o|an|a|aron|ando|ador|ada|ado)\b.*(sexual|de mi|nin|hij|menor|me )|(me|nos|la|lo) abus|abuso sexual/, /\bviol(o|aron|acion|ada|ado|an)\b/,
  /\b(me|nos|le|la|lo) (pega|pegan|golpea|golpean|golpeo|maltrata|maltratan|amenaza|amenazan|toca|tocan|toco)\b/, /violencia (familiar|domestica|en casa|en mi)/,
];
export const hayPeligro = (texto: string) => {
  const t = texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return PELIGRO.some((p) => p.test(t));
};
