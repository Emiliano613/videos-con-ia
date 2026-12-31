import type { Metadata } from "next";
import { Suspense } from "react";
import { FormularioRegistro } from "@/components/portal/formularios-cuenta";
import { Cargando } from "@/components/ui/piezas";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function Pagina() {
  return (
    <>
      <h1 className="titulo-l text-marino">Crear cuenta</h1>
      <p className="mb-8 mt-3 text-tenue">Para miembros y amigos de la congregación. Es gratis.</p>
      <Suspense fallback={<Cargando />}><FormularioRegistro /></Suspense>
    </>
  );
}
