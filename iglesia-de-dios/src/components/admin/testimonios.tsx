"use client";

import { useAccion } from "@/components/ui/avisos";
import { Boton } from "@/components/ui/boton";
import { BotonConfirmar } from "@/components/ui/confirmar";
import { Ejemplo, Etiqueta } from "@/components/ui/piezas";
import { moderarTestimonio } from "@/lib/acciones/admin";
import { eliminarTestimonio } from "@/lib/acciones/comunidad";
import { fechaMedia } from "@/lib/fechas";
import type { Testimonio } from "@/lib/tipos";

const ESTADO = { pendiente: ["oro", "Por revisar"], aprobado: ["bien", "Publicado"], rechazado: ["alerta", "Rechazado"] } as const;

export function TarjetaTestimonio({ t }: { t: Testimonio }) {
  const { pendiente, ejecutar } = useAccion();
  const [tono, texto] = ESTADO[t.estado ?? "pendiente"];
  return (
    <li className="rounded-panel bg-white p-6 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl text-marino">{t.titulo}</h2><p className="flex flex-wrap items-center gap-2 text-sm text-tenue">{t.autor_nombre}, {fechaMedia(t.creado_en)} <Ejemplo si={t.es_ejemplo} /></p></div><Etiqueta tono={tono}>{texto}</Etiqueta></div>
      <p className="mt-4 whitespace-pre-line">{t.contenido}</p>
      <div className="mt-5 flex flex-wrap gap-2 border-t border-linea pt-4">
        {t.estado !== "aprobado" && <Boton tamano="s" disabled={pendiente} onClick={() => ejecutar(() => moderarTestimonio(t.id, "aprobado"))}>Publicar</Boton>}
        {t.estado !== "rechazado" && <Boton variante="suave" tamano="s" disabled={pendiente} onClick={() => ejecutar(() => moderarTestimonio(t.id, "rechazado"))}>{t.estado === "aprobado" ? "Retirar" : "Rechazar"}</Boton>}
        <BotonConfirmar pregunta="¿Eliminar?" accion={() => eliminarTestimonio(t.id)}>Eliminar</BotonConfirmar>
      </div>
    </li>
  );
}
