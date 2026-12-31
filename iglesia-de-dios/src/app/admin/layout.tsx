import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Armazon, type Opcion } from "@/components/portal/armazon";
import { BotonSalir } from "@/components/portal/salir";
import { Cargando } from "@/components/ui/piezas";
import { exigirRol } from "@/lib/sesion";
import type { Rol } from "@/lib/tipos";

export const metadata: Metadata = { title: { default: "Administración", template: "%s · Administración" }, robots: { index: false } };

const TODAS: (Opcion & { roles: Rol[] })[] = [
  { href: "/admin", texto: "Resumen", icono: "panel", roles: ["editor", "admin"] },
  { href: "/admin/usuarios", texto: "Usuarios", icono: "usuarios", roles: ["admin"] },
  { href: "/admin/contenido/anuncios", texto: "Anuncios", icono: "avisos", roles: ["editor", "admin"] },
  { href: "/admin/contenido/eventos", texto: "Eventos", icono: "calendario", roles: ["editor", "admin"] },
  { href: "/admin/contenido/predicaciones", texto: "Predicaciones", icono: "predicaciones", roles: ["editor", "admin"] },
  { href: "/admin/contenido/documentos", texto: "Biblioteca", icono: "documentos", roles: ["editor", "admin"] },
  { href: "/admin/peticiones", texto: "Oración", icono: "oracion", roles: ["lider", "admin"] },
  { href: "/admin/testimonios", texto: "Testimonios", icono: "testimonios", roles: ["editor", "admin"] },
  { href: "/admin/ajustes", texto: "Ajustes", icono: "ajustes", roles: ["admin"] },
];

async function Contenido({ children }: { children: React.ReactNode }) {
  const p = await exigirRol("lider", "editor", "admin");
  const opciones = TODAS.filter((o) => o.roles.includes(p.rol)).map(({ href, texto, icono }): Opcion => ({ href, texto, icono }));
  return (
    <Armazon
      titulo="Administración" opciones={opciones} abajo={opciones.slice(0, 5).map((o) => (o.icono === "predicaciones" ? { ...o, texto: "Mensajes" } : o))}
      extra={<><Link href="/mi-iglesia" className="flex min-h-11 items-center font-bold text-oro underline-offset-4 hover:underline">Volver a Mi Iglesia</Link><BotonSalir variante="cristal" /></>}
    >
      {children}
    </Armazon>
  );
}

export default function LayoutAdmin({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<Cargando texto="Abriendo administración" />}><Contenido>{children}</Contenido></Suspense>;
}
