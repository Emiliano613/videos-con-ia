import Link from "next/link";
import { Logo } from "@/components/marca/logo";
import { EnlaceBoton } from "@/components/ui/boton";

export default function NoEncontrada() {
  return (
    <main id="contenido" className="fondo-noche flex min-h-dvh flex-1 flex-col text-white">
      <div className="contenedor flex flex-1 flex-col py-8">
        <Link href="/" aria-label="Ir al inicio" className="self-start"><Logo tono="blanco" className="h-10" /></Link>
        <div className="my-auto py-16">
          <h1 className="titulo-l max-w-[14ch]">Esta página no existe o cambió de lugar</h1>
          <p className="mt-5 max-w-lg text-lg text-white/80">Revisa la dirección o vuelve al inicio para seguir desde ahí.</p>
          <div className="mt-8 flex flex-wrap gap-3"><EnlaceBoton href="/" variante="oro">Ir al inicio</EnlaceBoton><EnlaceBoton href="/eventos" variante="cristal">Ver el calendario</EnlaceBoton></div>
        </div>
      </div>
    </main>
  );
}
