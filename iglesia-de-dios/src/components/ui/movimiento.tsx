"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

const CURVA = [0.16, 1, 0.3, 1] as const;

/** Carga solo el subconjunto necesario de Motion y respeta "reducir movimiento". */
export function Movimiento({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Aparición única al desplazarse. Usar una vez por bloque, no por elemento. */
export function Revelar({ children, className, retraso = 0, y = 28 }: { children: ReactNode; className?: string; retraso?: number; y?: number }) {
  return (
    <m.div
      data-revela
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: CURVA, delay: retraso }}
    >
      {children}
    </m.div>
  );
}
