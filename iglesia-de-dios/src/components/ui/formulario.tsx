"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { unstable_rethrow } from "next/navigation";
import { createContext, startTransition, use, useActionState, useEffect, useId, useRef, type ComponentProps, type ReactNode } from "react";
import { Boton, type EstiloBoton } from "@/components/ui/boton";
import type { Resultado } from "@/lib/tipos";

const Contexto = createContext<{ estado: Resultado | null; pendiente: boolean }>({ estado: null, pendiente: false });
export const useFormulario = () => use(Contexto);

interface PropsFormulario {
  accion: (previo: Resultado | null, datos: FormData) => Promise<Resultado>;
  children: ReactNode;
  className?: string;
  /** Se llama una vez por cada envío exitoso. */
  alExito?: (r: Resultado, form: HTMLFormElement) => void;
  /** Oculta el mensaje general de éxito cuando la pantalla ya muestra el suyo. */
  sinExito?: boolean;
  /** No muestra ningún mensaje general: la pantalla lo coloca con useFormulario. */
  sinMensaje?: boolean;
}

/**
 * Formulario conectado a una acción del servidor. Conserva lo escrito si hay
 * errores (React vacía el formulario por defecto) y lleva el foco al primero.
 */
export function Formulario({ accion, children, className = "space-y-5", alExito, sinExito, sinMensaje }: PropsFormulario) {
  const [estado, enviar, pendiente] = useActionState(async (previo: Resultado | null, datos: FormData): Promise<Resultado> => {
    try {
      return await accion(previo, datos);
    } catch (e) {
      unstable_rethrow(e); // redirecciones de Next
      return { ok: false, mensaje: "Sin conexión con el servidor. Lo que escribiste sigue aquí: vuelve a intentarlo." };
    }
  }, null);
  const ref = useRef<HTMLFormElement>(null);
  const atendido = useRef<Resultado | null>(null);

  useEffect(() => {
    if (!estado || atendido.current === estado || !ref.current) return;
    atendido.current = estado;
    if (estado.ok) alExito?.(estado, ref.current);
    else ref.current.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalido]')?.focus();
  }, [estado, alExito]);

  return (
    <Contexto value={{ estado, pendiente }}>
      <form
        ref={ref}
        action={enviar}
        noValidate
        className={className}
        onSubmit={(e) => {
          e.preventDefault();
          const datos = new FormData(e.currentTarget);
          startTransition(() => enviar(datos));
        }}
      >
        {children}
        {!sinMensaje && estado?.mensaje && !(estado.ok && sinExito) && <Mensaje ok={estado.ok}>{estado.mensaje}</Mensaje>}
      </form>
    </Contexto>
  );
}

export function Mensaje({ ok, children }: { ok: boolean; children: ReactNode }) {
  const Icono = ok ? CircleCheck : CircleAlert;
  return (
    <p role={ok ? "status" : "alert"} className={`flex items-start gap-3 rounded-campo px-4 py-3 text-sm ${ok ? "bg-bien-fondo text-bien" : "bg-alerta-fondo text-alerta"}`}>
      <Icono className="mt-0.5 size-5 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

const CONTROL =
  "w-full rounded-campo border border-[#aebccb] bg-white px-4 py-2.5 text-base text-tinta transition-colors placeholder:text-tenue/80 hover:border-acero focus:border-marino focus:outline-2 focus:outline-offset-0 focus:outline-oro aria-[invalid=true]:border-alerta";

type PropsCampo = { etiqueta: string; nombre: string; ayuda?: ReactNode; opcional?: boolean; className?: string } & (
  | ({ como?: "input" } & Omit<ComponentProps<"input">, "name">)
  | ({ como: "textarea" } & Omit<ComponentProps<"textarea">, "name">)
  | ({ como: "select" } & Omit<ComponentProps<"select">, "name">)
);

export function Campo({ etiqueta, nombre, ayuda, opcional, className = "", ...control }: PropsCampo) {
  const id = useId();
  const error = useFormulario().estado?.errores?.[nombre];
  const comunes = {
    id, name: nombre, className: CONTROL, "aria-invalid": error ? true : undefined,
    "aria-describedby": [error && `${id}-e`, ayuda && `${id}-a`].filter(Boolean).join(" ") || undefined,
  };
  const { como, ...resto } = control;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-marino">
        {etiqueta} {opcional && <span className="font-normal text-tenue">(opcional)</span>}
      </label>
      {como === "textarea" ? <textarea {...(resto as ComponentProps<"textarea">)} {...comunes} />
        : como === "select" ? <select {...(resto as ComponentProps<"select">)} {...comunes} className={CONTROL.replace("bg-white px-4", "pl-4 pr-10")} />
        : <input {...(resto as ComponentProps<"input">)} {...comunes} />}
      {error && <p id={`${id}-e`} className="mt-1.5 text-sm text-alerta">{error}</p>}
      {ayuda && <p id={`${id}-a`} className="mt-1.5 text-sm text-tenue">{ayuda}</p>}
    </div>
  );
}

export function Casilla({ etiqueta, nombre, ayuda, ...resto }: { etiqueta: ReactNode; nombre: string; ayuda?: ReactNode } & Omit<ComponentProps<"input">, "name">) {
  const id = useId();
  const error = useFormulario().estado?.errores?.[nombre];
  return (
    <div className="flex items-start gap-3">
      <input id={id} type="checkbox" name={nombre} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : undefined} className="mt-1 size-5 shrink-0 accent-marino" {...resto} />
      <div className="text-sm">
        <label htmlFor={id} className="font-medium text-tinta">{etiqueta}</label>
        {ayuda && <p className="text-tenue">{ayuda}</p>}
        {error && <p id={`${id}-e`} className="text-alerta">{error}</p>}
      </div>
    </div>
  );
}

export function Enviar({ children, enviando = "Enviando…", ...resto }: { children: ReactNode; enviando?: string; className?: string } & EstiloBoton) {
  const { pendiente } = useFormulario();
  return <Boton type="submit" disabled={pendiente} {...resto}>{pendiente ? enviando : children}</Boton>;
}
