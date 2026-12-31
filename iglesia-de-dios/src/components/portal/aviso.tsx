import { Pin } from "lucide-react";
import { Ejemplo, Etiqueta } from "@/components/ui/piezas";
import { fechaMedia } from "@/lib/fechas";
import type { Anuncio } from "@/lib/tipos";

export function Aviso({ a, resumen = false }: { a: Anuncio; resumen?: boolean }) {
  return (
    <li className={`rounded-panel bg-white p-5 shadow-panel sm:p-6 ${a.importante ? "ring-2 ring-oro" : ""}`}>
      <h3 className="text-xl text-marino">{a.titulo}</h3>
      <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-tenue">
        {fechaMedia(a.creado_en)}
        {a.importante && <Etiqueta tono="oro"><Pin className="size-3.5" aria-hidden /> Importante</Etiqueta>}
        <Ejemplo si={a.es_ejemplo} />
      </p>
      <p className={`mt-3 whitespace-pre-line ${resumen ? "line-clamp-3" : ""}`}>{a.contenido}</p>
    </li>
  );
}
