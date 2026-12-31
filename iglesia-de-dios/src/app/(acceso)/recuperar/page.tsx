import type { Metadata } from "next";
import { Suspense } from "react";
import { FormularioRecuperar } from "@/components/portal/formularios-cuenta";
import { Cargando } from "@/components/ui/piezas";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function Pagina() {
  return (
    <>
      <h1 className="titulo-l text-marino">Recuperar contraseña</h1>
      <p className="mb-8 mt-3 text-tenue">Escribe tu correo y te enviaremos un enlace para elegir una nueva.</p>
      <Suspense fallback={<Cargando />}><FormularioRecuperar /></Suspense>
    </>
  );
}
