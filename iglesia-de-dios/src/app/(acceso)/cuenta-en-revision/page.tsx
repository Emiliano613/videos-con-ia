import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { BotonSalir } from "@/components/portal/salir";
import { EnlaceBoton } from "@/components/ui/boton";
import { Cargando } from "@/components/ui/piezas";
import { obtenerPerfil } from "@/lib/sesion";

export const metadata: Metadata = { title: "Estado de tu cuenta" };

async function Estado() {
  const p = await obtenerPerfil();
  if (!p) redirect("/acceso");
  if (p.estado === "activo") redirect("/mi-iglesia");
  const suspendida = p.estado === "suspendido";
  return (
    <>
      <h1 className="titulo-l text-marino">{suspendida ? "Tu cuenta está suspendida" : `Gracias, ${p.nombre.split(" ")[0]}`}</h1>
      <p className="mt-5 text-lg">
        {suspendida
          ? "Por ahora no puedes entrar a Mi Iglesia. Habla con los responsables de la congregación para resolverlo."
          : "Tu correo está confirmado. Para cuidar la información de los hermanos, un administrador aprueba cada cuenta antes de abrir el portal."}
      </p>
      {!suspendida && <p className="mt-4 text-tenue">Mientras tanto puedes ver el calendario y las predicaciones públicas.</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        <EnlaceBoton href="/">Ir al sitio</EnlaceBoton>
        <BotonSalir />
      </div>
    </>
  );
}

export default function Pagina() {
  return <Suspense fallback={<Cargando />}><Estado /></Suspense>;
}
