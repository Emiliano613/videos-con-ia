import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Globo } from "@/components/marca/globo";
import { Logo } from "@/components/marca/logo";
import { FOTOS } from "@/lib/fotos";

export const metadata: Metadata = { robots: { index: false } };

export default function LayoutAcceso({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative isolate hidden overflow-hidden bg-noche text-white lg:block">
        <Image src={FOTOS.lago.src} alt="" fill preload sizes="55vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(7_23_40/0.65),rgb(7_23_40/0.9))]" />
        <Globo className="entra-suave absolute -left-[12%] top-[12%] -z-10 aspect-[5/4] w-[95%] opacity-80" />
        <div className="flex h-full flex-col justify-between p-12">
          <Link href="/" aria-label="Volver al inicio" className="self-start"><Logo tono="blanco" className="h-11" /></Link>
          <p className="titulo-l max-w-[12ch] font-titulo">Tu iglesia te espera adentro</p>
        </div>
      </aside>
      <main id="contenido" className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" aria-label="Volver al inicio" className="self-start lg:hidden"><Logo className="h-9" /></Link>
        <div className="m-auto w-full max-w-md py-10">{children}</div>
        <p className="text-center text-sm text-tenue"><Link href="/privacidad" className="underline underline-offset-4 hover:text-marino">Aviso de privacidad</Link></p>
      </main>
    </div>
  );
}
