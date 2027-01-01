import "server-only";

/*
 * Modelo abierto Llama, ejecutado en Cloudflare Workers AI. El plan gratis da una cuota
 * diaria compartida por toda la congregación; al agotarse deja de responder, no cobra.
 */
const CUENTA = process.env.CLOUDFLARE_ACCOUNT_ID?.trim() ?? "";
const CLAVE = process.env.CLOUDFLARE_API_TOKEN?.trim() ?? "";
const MODELO = process.env.ASISTENTE_MODELO || "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

/** Sin cuenta y clave la sección existe, pero avisa que aún no está activada. */
export const ASISTENTE_LISTO = Boolean(CUENTA && CLAVE);

export interface Turno { role: "system" | "user" | "assistant"; content: string }

export class ErrorServicio extends Error {
  constructor(readonly estado: number, readonly cuotaAgotada: boolean) { super(`servicio ${estado}${cuotaAgotada ? ", cuota diaria agotada" : ""}`); this.name = "ErrorServicio"; }
}

export async function preguntar(mensajes: Turno[], signal: AbortSignal) {
  const r = await fetch(`${process.env.ASISTENTE_URL || "https://api.cloudflare.com"}/client/v4/accounts/${encodeURIComponent(CUENTA)}/ai/v1/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${CLAVE}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODELO, messages: mensajes, max_tokens: 1200, temperature: 0.3, stream: true }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(90_000)]),
    cache: "no-store",
  });
  if (!r.ok || !r.body) {
    const detalle = await r.text().catch(() => "");
    throw new ErrorServicio(r.status, r.status === 429 && /neuron|daily|4006|3036/i.test(detalle));
  }
  return r.body;
}
