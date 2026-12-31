"use client";

import { useScroll, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

function Palabra({ avance, desde, hasta, children }: { avance: MotionValue<number>; desde: number; hasta: number; children: string }) {
  const opacity = useTransform(avance, (v) => 0.22 + 0.78 * Math.min(1, Math.max(0, (v - desde) / (hasta - desde))));
  return <m.span style={{ opacity }}>{children} </m.span>;
}

/** Las palabras se encienden conforme se avanza en la página. */
export function Versiculo({ texto, cita }: { texto: string; cita: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.65"] });
  const palabras = texto.split(/\s+/);
  return (
    <section ref={ref} aria-label="Versículo destacado" className="fondo-noche py-28 text-white sm:py-40">
      <figure className="contenedor">
        <blockquote className="max-w-5xl font-titulo text-[clamp(1.9rem,1.1rem+3.6vw,4.4rem)] italic leading-[1.14] tracking-[-0.01em]">
          {palabras.map((p, i) => (
            <Palabra key={i} avance={scrollYProgress} desde={(i / palabras.length) * 0.85} hasta={((i + 2) / palabras.length) * 0.85}>{p}</Palabra>
          ))}
        </blockquote>
        <figcaption className="mt-8 text-lg text-oro">{cita}</figcaption>
      </figure>
    </section>
  );
}
