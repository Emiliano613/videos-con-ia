"use client";

import { Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/marca/logo";
import { EnlaceBoton } from "@/components/ui/boton";

const ENLACES = [
  { href: "/nosotros", texto: "La iglesia" },
  { href: "/eventos", texto: "Eventos" },
  { href: "/predicaciones", texto: "Predicaciones" },
  { href: "/biblioteca", texto: "Biblioteca" },
];

export function Encabezado({ enVivo }: { enVivo: boolean }) {
  const ruta = usePathname();
  const [bajo, setBajo] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const portada = ruta === "/";
  const claro = !portada || bajo;

  useEffect(() => {
    const leer = () => setBajo(scrollY > 40);
    leer();
    addEventListener("scroll", leer, { passive: true });
    return () => removeEventListener("scroll", leer);
  }, []);
  useEffect(() => { menu.current?.close(); }, [ruta]);

  const activo = (href: string) => ruta === href || ruta.startsWith(`${href}/`);

  return (
    <header
      className={`no-imprimir inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${portada ? "fixed" : "sticky"} ${
        claro ? "bg-white/85 shadow-[0_1px_0_var(--color-linea)] backdrop-blur-xl" : "text-white"
      }`}
    >
      <div className="contenedor flex h-[4.75rem] items-center justify-between gap-6">
        <Link href="/" aria-label="Iglesia de Dios (7° día), inicio" className="relative flex min-h-11 shrink-0 items-center">
          <Logo tono="marino" prioridad className={`h-9 transition-opacity duration-500 sm:h-10 ${claro ? "" : "opacity-0"}`} />
          {portada && <span aria-hidden className={`absolute inset-0 flex items-center transition-opacity duration-500 ${claro ? "opacity-0" : ""}`}><Logo tono="blanco" prioridad className="h-9 sm:h-10" /></span>}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {ENLACES.map((e) => (
            <Link
              key={e.href} href={e.href} aria-current={activo(e.href) ? "page" : undefined}
              className={`group relative px-4 py-3 font-medium ${claro ? "text-marino" : "text-white"}`}
            >
              {e.texto}
              <span aria-hidden className={`absolute inset-x-4 bottom-2 h-0.5 origin-left bg-oro transition-transform duration-300 ease-sereno group-hover:scale-x-100 ${activo(e.href) ? "" : "scale-x-0"}`} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {enVivo && (
            <Link href="/predicaciones#en-vivo" className="hidden items-center gap-2 px-3 font-bold sm:flex">
              <span aria-hidden className="size-2.5 rounded-full bg-[#e5484d] animate-[pulso_1.6s_ease-in-out_infinite]" /> En vivo
            </Link>
          )}
          <EnlaceBoton href="/mi-iglesia" variante={claro ? "marino" : "cristal"} tamano="s" className="max-sm:hidden">
            <UserRound className="size-4" aria-hidden /> Mi Iglesia
          </EnlaceBoton>
          <button type="button" onClick={() => menu.current?.showModal()} aria-label="Abrir menú" className="-mr-2 grid size-12 place-items-center rounded-full lg:hidden">
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={menu} aria-label="Menú"
        className="panel fondo-noche m-0 h-dvh max-h-none w-full max-w-none text-white"
        onClick={(e) => { if ((e.target as HTMLElement).closest("a")) menu.current?.close(); }}
      >
        <div className="contenedor flex h-full flex-col overflow-y-auto pb-10">
          <div className="flex h-[4.75rem] shrink-0 items-center justify-between">
            <Logo tono="blanco" className="h-9 sm:h-10" />
            <button type="button" onClick={() => menu.current?.close()} aria-label="Cerrar menú" className="-mr-2 grid size-12 place-items-center rounded-full">
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <nav aria-label="Menú móvil" className="my-auto flex flex-col py-8">
            {[{ href: "/", texto: "Inicio" }, ...ENLACES].map((e, i) => (
              <Link
                key={e.href} href={e.href} aria-current={ruta === e.href ? "page" : undefined}
                className="entra border-b border-white/10 py-3.5 font-titulo text-[2.1rem] leading-tight aria-[current=page]:text-oro"
                style={{ "--d": `${0.06 * i + 0.08}s` } as React.CSSProperties}
              >
                {e.texto}
              </Link>
            ))}
          </nav>
          <div className="grid gap-3">
            {enVivo && <EnlaceBoton href="/predicaciones#en-vivo" variante="cristal">Ver la transmisión en vivo</EnlaceBoton>}
            <EnlaceBoton href="/mi-iglesia" variante="oro"><UserRound className="size-5" aria-hidden /> Entrar a Mi Iglesia</EnlaceBoton>
          </div>
        </div>
      </dialog>
    </header>
  );
}
