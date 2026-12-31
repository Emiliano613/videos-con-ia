"use client";

import { useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";

/** Inclina su contenido hacia el cursor. En pantallas táctiles queda quieto. */
export function Inclinar({ children, className = "", grados = 8, reposo = 0 }: { children: ReactNode; className?: string; grados?: number; reposo?: number }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const op = { stiffness: 120, damping: 18 };
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [reposo - grados, reposo + grados]), op);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [grados, -grados]), op);
  return (
    <div
      className={`[perspective:1200px] ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const c = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - c.left) / c.width - 0.5);
        y.set((e.clientY - c.top) / c.height - 0.5);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      <m.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>{children}</m.div>
    </div>
  );
}

/** Desplaza su contenido a otra velocidad que la página. */
export function Paralaje({ children, className = "", recorrido = 60 }: { children: ReactNode; className?: string; recorrido?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [recorrido, -recorrido]);
  return <div ref={ref} className={className}><m.div style={{ y }} className="h-full">{children}</m.div></div>;
}
