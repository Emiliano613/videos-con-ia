import type { Metadata } from "next";
import { Suspense } from "react";
import { FormularioContrasena } from "@/components/portal/formularios-cuenta";
import { Cargando } from "@/components/ui/piezas";

export const metadata: Metadata = { title: "Elige una contraseña nueva" };

export default function Pagina() {
  return (
    <>
      <h1 className="titulo-l text-marino">Elige una contraseña nueva</h1>
      <p className="mb-8 mt-3 text-tenue">Después podrás entrar con ella desde cualquier dispositivo.</p>
      <Suspense fallback={<Cargando />}><FormularioContrasena alPortal /></Suspense>
    </>
  );
}
