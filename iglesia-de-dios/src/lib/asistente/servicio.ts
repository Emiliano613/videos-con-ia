import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { getVercelOidcToken } from "@vercel/oidc";

const MODELO = process.env.ASISTENTE_MODELO ?? "";

/** Sin modelo configurado la sección existe, pero avisa que aún no está activada. */
export const ASISTENTE_LISTO = Boolean(MODELO);

/**
 * Pide la respuesta al modelo a través de Vercel AI Gateway. Publicado en Vercel no
 * necesita clave: se identifica con el token del propio proyecto, que dura poco y
 * por eso se pide en cada llamada.
 */
export async function preguntar(instrucciones: string, congregacion: string, mensajes: Anthropic.MessageParam[], signal: AbortSignal) {
  const cliente = new Anthropic({
    apiKey: process.env.AI_GATEWAY_API_KEY || (await getVercelOidcToken()),
    baseURL: process.env.ASISTENTE_URL || "https://ai-gateway.vercel.sh",
    maxRetries: 1,
    timeout: 60_000,
  });
  return cliente.messages.create({
    model: MODELO,
    max_tokens: 8000,
    thinking: { type: "adaptive" },
    output_config: { effort: "low" },
    system: [
      { type: "text", text: instrucciones, cache_control: { type: "ephemeral" } },
      { type: "text", text: congregacion, cache_control: { type: "ephemeral" } },
    ],
    messages: mensajes,
    stream: true,
  }, { signal });
}
