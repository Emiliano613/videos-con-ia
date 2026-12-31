import Image from "next/image";
import type { ReactNode } from "react";

/** Encabezado fotográfico de las páginas interiores. */
export function Cabecera({ titulo, children, foto }: { titulo: string; children: ReactNode; foto?: { src: string; foco?: string } }) {
  return (
    <div className="fondo-noche relative isolate overflow-hidden text-white">
      {foto && (
        <>
          <Image src={foto.src} alt="" fill preload sizes="100vw" className="-z-20 animate-[acercar_2s_var(--ease-sereno)_both] object-cover" style={{ objectPosition: foto.foco }} />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_23_40/0.94),rgb(7_23_40/0.5))]" />
        </>
      )}
      <div className="contenedor py-16 sm:py-24">
        <h1 className="titulo-l entra max-w-[16ch]">{titulo}</h1>
        <p className="entra mt-5 max-w-2xl text-lg text-white/85" style={{ "--d": "0.12s" } as React.CSSProperties}>{children}</p>
      </div>
    </div>
  );
}
