import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Armazon, type Opcion } from "@/components/portal/armazon";
import { BotonSalir } from "@/components/portal/salir";
import { Cargando } from "@/components/ui/piezas";
import { obtenerPerfil } from "@/lib/sesion";

export const metadata: Metadata = { title: { default: "Mi Iglesia", template: "%s · Mi Iglesia" }, robots: { index: false } };

const OPCIONES: Opcion[] = [
  { href: "/mi-iglesia", texto: "Inicio", icono: "inicio" },
  { href: "/mi-iglesia/asistente", texto: "Asistente", icono: "asistente" },
  { href: "/mi-iglesia/avisos", texto: "Avisos", icono: "avisos" },
  { href: "/mi-iglesia/calendario", texto: "Calendario", icono: "calendario" },
  { href: "/mi-iglesia/oracion", texto: "Oración", icono: "oracion" },
  { href: "/mi-iglesia/biblioteca", texto: "Biblioteca", icono: "biblioteca" },
  { href: "/mi-iglesia/predicaciones", texto: "Predicaciones", icono: "predicaciones" },
  { href: "/mi-iglesia/testimonios", texto: "Testimonios", icono: "testimonios" },
  { href: "/mi-iglesia/recursos", texto: "Recursos cristianos", icono: "recursos" },
  { href: "/mi-iglesia/perfil", texto: "Mi perfil", icono: "perfil" },
];
const ABAJO = [OPCIONES[0], OPCIONES[3], OPCIONES[4], OPCIONES[5], { ...OPCIONES[6], texto: "Mensajes" }];

async function EnlaceAdmin() {
  const p = await obtenerPerfil();
  if (!p || p.estado !== "activo" || p.rol === "miembro") return null;
  return <Link href="/admin" className="flex min-h-11 items-center font-bold text-oro underline-offset-4 hover:underline">Ir a administración</Link>;
}

export default function LayoutPortal({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<Cargando texto="Abriendo Mi Iglesia" />}>
      <Armazon
        titulo="Mi Iglesia" opciones={OPCIONES} abajo={ABAJO}
        extra={<><Suspense><EnlaceAdmin /></Suspense><Link href="/" className="flex min-h-11 items-center text-white/80 underline-offset-4 hover:underline">Ver el sitio público</Link><BotonSalir variante="cristal" /></>}
      >
        {children}
      </Armazon>
    </Suspense>
  );
}
