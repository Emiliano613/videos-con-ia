"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** Ventana modal sobre <dialog>: el navegador se encarga del foco, Escape y el fondo inerte. */
export function Dialogo({ abierto, alCerrar, titulo, children, ancho = "max-w-2xl" }: {
  abierto: boolean; alCerrar: () => void; titulo: string; children: ReactNode; ancho?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
    document.documentElement.style.overflow = abierto ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      onClose={alCerrar}
      onClick={(e) => { if (e.target === ref.current) alCerrar(); }}
      aria-label={titulo}
      className={`panel m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] ${ancho} overflow-y-auto overscroll-contain rounded-panel bg-white p-0 shadow-alto`}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-6 border-b border-linea bg-white/95 px-6 py-4 backdrop-blur sm:px-8">
        <h2 className="text-xl text-marino">{titulo}</h2>
        <button type="button" onClick={alCerrar} aria-label="Cerrar" className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-tenue transition-colors hover:bg-niebla hover:text-marino">
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <div className="px-6 py-6 sm:px-8 sm:py-8">{children}</div>
    </dialog>
  );
}
