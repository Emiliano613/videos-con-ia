"use client";

import {
  BookOpenText, CalendarDays, FileText, HandHeart, House, LayoutDashboard, LibraryBig, Megaphone, Menu, MessageSquareQuote, MessagesSquare, Mic, Settings, UserRound, Users, X, type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { Emblema, Logo } from "@/components/marca/logo";

const ICONOS = {
  inicio: House, avisos: Megaphone, calendario: CalendarDays, biblioteca: BookOpenText, predicaciones: Mic, oracion: HandHeart,
  testimonios: MessageSquareQuote, recursos: LibraryBig, perfil: UserRound, panel: LayoutDashboard, usuarios: Users, documentos: FileText, ajustes: Settings, asistente: MessagesSquare,
} satisfies Record<string, LucideIcon>;

export interface Opcion { href: string; texto: string; icono: keyof typeof ICONOS }

/** Estructura compartida del portal y de la administración: barra lateral en escritorio, pestañas abajo en el celular. */
export function Armazon({ opciones, abajo, titulo, extra, children }: {
  opciones: Opcion[]; abajo: Opcion[]; titulo: string; extra: ReactNode; children: ReactNode;
}) {
  const ruta = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const raiz = opciones[0].href;
  const activo = (href: string) => (href === raiz ? ruta === href : ruta === href || ruta.startsWith(`${href}/`));
  useEffect(() => { menu.current?.close(); }, [ruta]);

  const lista = (
    <ul className="space-y-0.5">
      {opciones.map((o) => {
        const Icono = ICONOS[o.icono];
        return (
          <li key={o.href}>
            <Link href={o.href} aria-current={activo(o.href) ? "page" : undefined} className="flex min-h-12 items-center gap-3.5 rounded-campo lg:[@media(max-height:52rem)]:min-h-10 px-4 text-white/80 transition-colors hover:bg-white/10 hover:text-white aria-[current=page]:bg-white/15 aria-[current=page]:font-bold aria-[current=page]:text-white">
              <Icono className={`size-5 ${activo(o.href) ? "text-oro" : ""}`} aria-hidden /> {o.texto}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="flex min-h-dvh flex-1 bg-niebla">
      <aside className="fondo-noche no-imprimir sticky top-0 hidden h-dvh w-72 shrink-0 flex-col overflow-y-auto px-4 py-7 text-white lg:flex lg:[@media(max-height:52rem)]:py-5">
        <Link href="/" aria-label="Ir al sitio público" className="px-4"><Logo tono="blanco" prioridad className="h-10" /></Link>
        <p className="mt-8 px-4 [@media(max-height:52rem)]:mt-5 font-titulo text-xl text-oro-claro">{titulo}</p>
        <nav aria-label={titulo} className="mt-3">{lista}</nav>
        <div className="mt-auto space-y-3 px-4 pt-8 [@media(max-height:52rem)]:space-y-1 [@media(max-height:52rem)]:pt-3">{extra}</div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="fondo-noche no-imprimir sticky top-0 z-40 flex h-16 items-center justify-between px-5 text-white lg:hidden">
          <Link href={raiz} className="flex min-h-12 items-center gap-3"><Emblema tono="blanco" className="h-7" /><span className="font-titulo text-xl">{titulo}</span></Link>
          <button type="button" onClick={() => menu.current?.showModal()} aria-label="Abrir menú" className="-mr-2 grid size-12 place-items-center rounded-full"><Menu className="size-6" aria-hidden /></button>
        </header>
        <main id="contenido" className="mx-auto w-full max-w-6xl flex-1 px-5 pb-32 pt-8 sm:px-8 lg:px-12 lg:pb-16 lg:pt-12">{children}</main>
      </div>

      <nav aria-label="Accesos rápidos" className="no-imprimir fixed inset-x-0 bottom-0 z-40 border-t border-linea bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <ul className="grid auto-cols-fr grid-flow-col">
          {abajo.map((o) => {
            const Icono = ICONOS[o.icono];
            return (
              <li key={o.href}>
                <Link href={o.href} aria-current={activo(o.href) ? "page" : undefined} className="relative flex h-[4.25rem] flex-col items-center justify-center gap-1 text-xs text-tenue aria-[current=page]:font-bold aria-[current=page]:text-marino">
                  {activo(o.href) && <span aria-hidden className="absolute top-0 h-[3px] w-10 rounded-b-full bg-oro" />}
                  <Icono className="size-6" strokeWidth={1.7} aria-hidden /> {o.texto}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <dialog ref={menu} aria-label="Menú" onClick={(e) => { if (e.target === menu.current || (e.target as HTMLElement).closest("a")) menu.current?.close(); }} className="panel fondo-noche m-0 ml-auto h-dvh max-h-none w-[min(21rem,88vw)] text-white">
        <div className="flex min-h-full flex-col p-4">
          <div className="mb-4 flex items-center justify-between pl-4"><span className="font-titulo text-xl text-oro-claro">{titulo}</span><button type="button" onClick={() => menu.current?.close()} aria-label="Cerrar menú" className="grid size-12 place-items-center rounded-full"><X className="size-6" aria-hidden /></button></div>
          <nav aria-label={`${titulo}, menú completo`}>{lista}</nav>
          <div className="mt-auto space-y-3 px-4 pt-8">{extra}</div>
        </div>
      </dialog>
    </div>
  );
}
