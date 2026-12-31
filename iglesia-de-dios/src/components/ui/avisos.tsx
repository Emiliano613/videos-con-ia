"use client";

import { CheckCircle2, CircleAlert } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { createContext, use, useCallback, useRef, useState, useTransition, type ReactNode } from "react";
import type { Resultado } from "@/lib/tipos";

interface Aviso { id: number; ok: boolean; mensaje: string }
const Contexto = createContext<(ok: boolean, mensaje: string) => void>(() => {});

export const useAviso = () => use(Contexto);

/** Ejecuta una acción del servidor y muestra su resultado como aviso. */
export function useAccion() {
  const avisar = useAviso();
  const [pendiente, transicion] = useTransition();
  const ejecutar = useCallback(
    (accion: () => Promise<Resultado>, alTerminar?: (r: Resultado) => void) =>
      transicion(async () => {
        const r = await accion().catch((): Resultado => ({ ok: false, mensaje: "Sin conexión con el servidor. Vuelve a intentarlo." }));
        if (r.mensaje) avisar(r.ok, r.mensaje);
        alTerminar?.(r);
      }),
    [avisar],
  );
  return { pendiente, ejecutar };
}

export function Avisos({ children }: { children: ReactNode }) {
  const [lista, setLista] = useState<Aviso[]>([]);
  const siguiente = useRef(0);
  const avisar = useCallback((ok: boolean, mensaje: string) => {
    const id = ++siguiente.current;
    setLista((l) => [...l.slice(-2), { id, ok, mensaje }]);
    setTimeout(() => setLista((l) => l.filter((a) => a.id !== id)), ok ? 4500 : 8000);
  }, []);

  return (
    <Contexto value={avisar}>
      {children}
      <div role="status" aria-live="polite" className="no-imprimir pointer-events-none fixed inset-x-4 bottom-24 z-[90] flex flex-col items-center gap-2 lg:bottom-8">
        <AnimatePresence>
          {lista.map((a) => (
            <m.div
              key={a.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-auto flex max-w-md items-start gap-3 rounded-campo bg-noche px-5 py-3.5 text-sm text-white shadow-alto"
            >
              {a.ok ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-oro" aria-hidden /> : <CircleAlert className="mt-0.5 size-5 shrink-0 text-[#ff9c92]" aria-hidden />}
              {a.mensaje}
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </Contexto>
  );
}
