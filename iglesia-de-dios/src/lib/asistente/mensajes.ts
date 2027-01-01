import { z } from "zod";

export const MAX_PREGUNTA = 1500;
/** Mensajes de la conversación que se envían como contexto. Impar: empieza y termina con quien pregunta. */
export const MAX_MENSAJES = 15;

export interface MensajeChat { autor: "yo" | "asistente"; texto: string }

export const esquemaConversacion = z.object({
  mensajes: z.array(z.discriminatedUnion("autor", [
    z.object({ autor: z.literal("yo"), texto: z.string().trim().min(1).max(MAX_PREGUNTA) }),
    z.object({ autor: z.literal("asistente"), texto: z.string().trim().min(1).max(30_000) }),
  ])).min(1).max(MAX_MENSAJES).refine((m) => m.length % 2 === 1 && m.every((x, i) => x.autor === (i % 2 ? "asistente" : "yo")), "Los turnos deben alternarse."),
});

/** Últimos turnos completos que caben en el contexto. */
export const recientes = (m: MensajeChat[]) => m.slice(-MAX_MENSAJES);
