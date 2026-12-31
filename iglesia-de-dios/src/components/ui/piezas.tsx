import type { ReactNode } from "react";

/** Siete marcas, la séptima en oro. Señal de identidad y de carga. */
export function Septimo({ cargando = false, className = "" }: { cargando?: boolean; className?: string }) {
  return (
    <span aria-hidden className={`inline-flex items-end gap-1.5 ${className}`}>
      {Array.from({ length: 7 }, (_, i) => (
        <span
          key={i}
          className={`w-0.5 origin-bottom rounded-full ${i === 6 ? "h-6 bg-oro" : "h-4 bg-current opacity-35"}`}
          style={cargando ? { animation: `marca 1.4s ease-in-out ${i * 0.12}s infinite` } : undefined}
        />
      ))}
    </span>
  );
}

export function Cargando({ texto = "Cargando" }: { texto?: string }) {
  return (
    <div role="status" className="flex min-h-[45vh] flex-col items-center justify-center gap-4 text-tenue">
      <Septimo cargando className="text-marino" />
      <span className="text-sm">{texto}…</span>
    </div>
  );
}

const TONOS = {
  ejemplo: "border border-dashed border-current opacity-80",
  oro: "bg-oro-claro/60 text-oro-hondo",
  marino: "bg-cielo text-marino",
  bien: "bg-bien-fondo text-bien",
  alerta: "bg-alerta-fondo text-alerta",
  claro: "bg-white/15 text-white",
} as const;

export function Etiqueta({ tono = "marino", children, className = "" }: { tono?: keyof typeof TONOS; children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${TONOS[tono]} ${className}`}>{children}</span>;
}

/** Marca todo lo que no es información real de la congregación. */
export const Ejemplo = ({ si = true, className }: { si?: boolean; className?: string }) =>
  si ? <Etiqueta tono="ejemplo" className={className}>Ejemplo</Etiqueta> : null;

export function Vacio({ icono, titulo, children }: { icono?: ReactNode; titulo: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-panel border border-dashed border-linea bg-niebla/60 p-8 text-tenue">
      {icono}
      <h3 className="text-xl text-marino">{titulo}</h3>
      {children}
    </div>
  );
}

export function EncabezadoPagina({ titulo, children, accion }: { titulo: string; children?: ReactNode; accion?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 lg:mb-10">
      <div className="max-w-2xl">
        <h1 className="titulo-m text-marino">{titulo}</h1>
        {children && <p className="mt-2 text-tenue">{children}</p>}
      </div>
      {accion}
    </header>
  );
}

/** Texto con formato mínimo: "## " para subtítulos, "- " para listas y líneas en blanco entre párrafos. */
export function TextoLargo({ texto }: { texto: string }) {
  const bloques = texto.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-5 text-lg leading-relaxed">
      {bloques.map((b, i) => {
        if (b.startsWith("## ")) return <h2 key={i} className="titulo-m pt-5 text-marino">{b.slice(3)}</h2>;
        if (b.split("\n").every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="space-y-2.5 border-l-2 border-oro pl-6">
              {b.split("\n").map((l, j) => <li key={j}>{l.slice(2)}</li>)}
            </ul>
          );
        }
        return <p key={i} className="whitespace-pre-line">{b}</p>;
      })}
    </div>
  );
}
