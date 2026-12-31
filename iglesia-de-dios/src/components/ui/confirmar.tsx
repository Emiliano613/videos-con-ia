"use client";

import { useState, type ReactNode } from "react";
import { Boton } from "@/components/ui/boton";
import { useAccion } from "@/components/ui/avisos";
import type { Resultado } from "@/lib/tipos";

/** Botón destructivo en dos pasos, sin ventana emergente. */
export function BotonConfirmar({ accion, children, pregunta, confirmar = "Sí, eliminar", alTerminar }: {
  accion: () => Promise<Resultado>; children: ReactNode; pregunta: string; confirmar?: string; alTerminar?: (r: Resultado) => void;
}) {
  const [preguntando, setPreguntando] = useState(false);
  const { pendiente, ejecutar } = useAccion();
  if (!preguntando) return <Boton variante="peligro" tamano="s" onClick={() => setPreguntando(true)}>{children}</Boton>;
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-sm">
      <span className="text-alerta">{pregunta}</span>
      <Boton
        autoFocus variante="peligro" tamano="s" disabled={pendiente}
        onClick={() => ejecutar(accion, (r) => { setPreguntando(false); alTerminar?.(r); })}
      >
        {pendiente ? "Eliminando…" : confirmar}
      </Boton>
      <Boton variante="suave" tamano="s" disabled={pendiente} onClick={() => setPreguntando(false)}>Cancelar</Boton>
    </span>
  );
}
