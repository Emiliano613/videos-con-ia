"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { Globo } from "@/components/marca/globo";
import { EnlaceBoton } from "@/components/ui/boton";
import { Ejemplo } from "@/components/ui/piezas";
import { FOTOS } from "@/lib/fotos";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function PortadaInicio({ proximo, enVivo }: { proximo: { id: string; titulo: string; cuando: string; ejemplo: boolean } | null; enVivo: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fondo = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const globo = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  // Como función: con rangos, Motion delega la opacidad a ViewTimeline y el texto arranca atenuado.
  const texto = useTransform(scrollYProgress, (v) => Math.max(0, 1 - v / 0.75));

  return (
    <section ref={ref} className="relative isolate flex min-h-[max(100svh,40rem)] flex-col overflow-hidden bg-noche text-white">
      <m.div style={{ y: fondo }} className="absolute inset-0 -z-20">
        <Image src={FOTOS.amanecer.src} alt="" fill preload sizes="100vw" quality={75} className="animate-[acercar_2.8s_var(--ease-sereno)_both] object-cover object-[50%_60%]" />
      </m.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(7_23_40/0.72)_0%,rgb(7_23_40/0.28)_38%,rgb(7_23_40/0.55)_72%,#071728_100%),linear-gradient(90deg,rgb(7_23_40/0.78)_0%,rgb(7_23_40/0.3)_55%,transparent_100%)]" />

      <m.div style={{ y: globo }} className="pointer-events-none absolute max-lg:[mask-image:linear-gradient(#000_42%,transparent_78%)] -right-[42%] top-[4%] -z-10 w-[118%] sm:-right-[22%] sm:w-[86%] lg:-right-[9%] lg:top-[7%] lg:w-[60%]">
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(240_217_164/0.34),transparent)]" />
        <Globo className="entra-suave relative aspect-[5/4] w-full" />
      </m.div>

      <m.div style={{ opacity: texto }} className="contenedor flex flex-1 flex-col justify-end pb-10 pt-32">
        <h1 className="titulo-xl max-w-[11ch] sm:max-w-none">
          <span className="linea-titulo" style={d(0.15)}><span>Unidos en fe,</span></span>{" "}
          <span className="linea-titulo" style={d(0.3)}><span>creciendo en Cristo</span></span>
        </h1>
        <p className="entra mt-6 max-w-xl text-lg text-white/90 sm:text-xl" style={d(0.65)}>
          La congregación al alcance de tu mano: actividades, predicaciones, estudio y oración en un mismo lugar.
        </p>
        <div className="entra mt-8 flex flex-wrap gap-3" style={d(0.8)}>
          <EnlaceBoton href="/nosotros" variante="oro">Explorar la iglesia</EnlaceBoton>
          <EnlaceBoton href="/eventos" variante="cristal">Consultar actividades</EnlaceBoton>
        </div>
      </m.div>

      <div className="contenedor entra pb-8" style={d(1)}>
        <div className="cristal flex items-center gap-5 rounded-panel p-4 sm:px-6">
          {enVivo ? (
            <Link href="/predicaciones#en-vivo" className="group flex flex-1 items-center gap-4">
              <span aria-hidden className="size-3 rounded-full bg-[#ff6b63] animate-[pulso_1.6s_ease-in-out_infinite]" />
              <span className="flex-1 text-lg font-bold">Estamos transmitiendo en vivo</span>
              <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          ) : proximo ? (
            <Link href={`/eventos?evento=${proximo.id}`} className="group flex min-w-0 flex-1 items-center gap-5">
              <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-1 xl:gap-x-6">
                <span className="text-oro-claro">Próxima actividad</span>
              <Ejemplo si={proximo.ejemplo} className="lg:order-last" />
                <span className="w-full min-w-0 text-lg font-bold lg:w-auto">{proximo.titulo}</span>
                <span className="text-white/85 first-letter:uppercase">{proximo.cuando}</span>
              </span>
              <ArrowRight className="hidden shrink-0 transition-transform group-hover:translate-x-1 sm:block" aria-hidden />
            </Link>
          ) : (
            <Link href="/eventos" className="flex-1">Muy pronto publicaremos las próximas actividades.</Link>
          )}
          <a href="#versiculo" aria-label="Bajar al contenido" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white/15"><ArrowDown className="size-5" aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}
