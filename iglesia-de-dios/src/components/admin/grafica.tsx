"use client";

import { useState } from "react";
import { fechaLarga, fechaCorta } from "@/lib/fechas";

/** Barras diarias de una sola medida, con lectura al pasar el cursor o con el teclado. */
export function BarrasDiarias({ titulo, unidad, datos }: { titulo: string; unidad: [string, string]; datos: { dia: string; valor: number }[] }) {
  const [i, setI] = useState<number | null>(null);
  const total = datos.reduce((s, d) => s + d.valor, 0);
  const tope = Math.max(4, ...datos.map((d) => d.valor));
  const sel = i === null ? null : datos[i];
  const n = sel?.valor ?? total;
  return (
    <figure className="rounded-panel bg-white p-6 shadow-panel">
      <figcaption>
        <span className="block font-bold text-marino">{titulo}</span>
        <span aria-live="polite" className="mt-1 flex items-baseline gap-2"><span className="font-titulo text-4xl leading-none text-marino">{n.toLocaleString("es-MX")}</span><span className="text-sm text-tenue">{sel ? fechaLarga(sel.dia) : `${n === 1 ? unidad[0] : unidad[1]} en 30 días`}</span></span>
      </figcaption>
      <div
        role="img" tabIndex={0}
        aria-label={`${titulo}: ${total} en los últimos 30 días. Usa las flechas para leer cada día.`}
        className="mt-5 flex h-28 border-b border-linea"
        onPointerLeave={() => setI(null)} onBlur={() => setI(null)}
        onKeyDown={(e) => {
          const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!paso) return;
          e.preventDefault();
          setI((v) => Math.min(datos.length - 1, Math.max(0, (v ?? (paso > 0 ? -1 : datos.length)) + paso)));
        }}
      >
        {datos.map((d, k) => (
          <span key={d.dia} onPointerEnter={() => setI(k)} onPointerDown={() => setI(k)} className="flex h-full flex-1 items-end px-px">
            <span className={`w-full rounded-t-[4px] transition-colors ${i === k ? "bg-oro-hondo" : "bg-acero"}`} style={{ height: d.valor ? `${Math.max(3, (d.valor / tope) * 100)}%` : 0 }} />
          </span>
        ))}
      </div>
      <div aria-hidden className="mt-2 flex justify-between text-xs text-tenue"><span>{fechaCorta(datos[0].dia)}</span><span>Hoy</span></div>
    </figure>
  );
}
