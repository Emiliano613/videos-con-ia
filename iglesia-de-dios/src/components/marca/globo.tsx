"use client";

import { useEffect, useRef } from "react";

const MERIDIANOS = 12;
const PARALELOS = [-60, -36, -12, 12, 36, 60];
const PASOS = 56;
const GRADO = Math.PI / 180;

type Punto = [x: number, y: number, z: number];
const enEsfera = (lat: number, lon: number): Punto => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];

/** Luces repartidas de forma pareja (espiral de Fibonacci) sobre el globo. */
const LUCES = Array.from({ length: 70 }, (_, i) => ({
  p: enEsfera(Math.asin(1 - (2 * (i + 0.5)) / 70), i * 2.39996),
  fase: (i * 1.7) % (Math.PI * 2),
}));

/**
 * El globo del emblema, en tres dimensiones. Canvas 2D con proyección propia:
 * pesa menos de 2 KB, frente a los cientos de una biblioteca 3D.
 */
export function Globo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lienzo = ref.current;
    const ctx = lienzo?.getContext("2d");
    if (!lienzo || !ctx) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ancho = 0, alto = 0, cuadro = 0, visible = true, previo = 0, giro = 0.4;
    const meta = { x: 0, y: 0 }, vista = { x: 0, y: 0 };

    const medir = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      ancho = lienzo.clientWidth; alto = lienzo.clientHeight;
      lienzo.width = ancho * dpr; lienzo.height = alto * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const dibujar = (t: number) => {
      ctx.clearRect(0, 0, ancho, alto);
      const rx = ancho * 0.47, ry = Math.min(alto * 0.47, rx * 0.74); // achatado, como el emblema
      const cx = ancho / 2, cy = alto / 2;
      const a = giro + vista.x * 0.35, b = 0.24 + vista.y * 0.22;
      const [sa, ca, sb, cb] = [Math.sin(a), Math.cos(a), Math.sin(b), Math.cos(b)];
      const girar = ([x, y, z]: Punto): Punto => {
        const x1 = x * ca + z * sa, z1 = z * ca - x * sa;
        return [x1, y * cb - z1 * sb, y * sb + z1 * cb];
      };
      const curva = (puntos: Punto[]) => {
        // Se agrupan los segmentos en frente y fondo para trazar solo dos veces.
        for (const frente of [false, true]) {
          ctx.beginPath();
          for (let i = 1; i < puntos.length; i++) {
            const p = puntos[i - 1], q = puntos[i];
            if ((p[2] + q[2] > 0) !== frente) continue;
            ctx.moveTo(cx + p[0] * rx, cy - p[1] * ry);
            ctx.lineTo(cx + q[0] * rx, cy - q[1] * ry);
          }
          ctx.strokeStyle = frente ? "rgba(240,217,164,0.62)" : "rgba(240,217,164,0.14)";
          ctx.lineWidth = frente ? 1.25 : 0.8;
          ctx.stroke();
        }
      };
      for (let i = 0; i < MERIDIANOS; i++) {
        const lon = (i / MERIDIANOS) * Math.PI;
        curva(Array.from({ length: PASOS + 1 }, (_, k) => girar(enEsfera((k / PASOS) * Math.PI * 2, lon))));
        if (i >= MERIDIANOS / 2) continue;
        const lat = PARALELOS[i] * GRADO;
        curva(Array.from({ length: PASOS + 1 }, (_, k) => girar(enEsfera(lat, (k / PASOS) * Math.PI * 2))));
      }
      for (const { p, fase } of LUCES) {
        const [x, y, z] = girar(p);
        if (z < -0.1) continue;
        const brillo = (0.35 + 0.65 * Math.abs(Math.sin(t / 2600 + fase))) * Math.min(1, z + 0.35);
        const px = cx + x * rx, py = cy - y * ry;
        ctx.fillStyle = `rgba(255,236,190,${brillo * 0.16})`;
        ctx.beginPath(); ctx.arc(px, py, 7, 0, 7); ctx.fill();
        ctx.fillStyle = `rgba(255,246,222,${brillo})`;
        ctx.beginPath(); ctx.arc(px, py, 1.7, 0, 7); ctx.fill();
      }
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7);
      ctx.strokeStyle = "rgba(240,217,164,0.8)"; ctx.lineWidth = 2.5; ctx.stroke();
    };

    const animar = (t: number) => {
      const dt = Math.min(t - previo, 50); previo = t;
      giro += dt * 0.00009;
      vista.x += (meta.x - vista.x) * 0.04; vista.y += (meta.y - vista.y) * 0.04;
      dibujar(t);
      if (visible) cuadro = requestAnimationFrame(animar);
    };

    medir(); dibujar(1200);
    const tam = new ResizeObserver(() => { medir(); dibujar(previo || 1200); });
    tam.observe(lienzo);
    if (quieto) return () => tam.disconnect();

    const mover = (e: PointerEvent) => { meta.x = e.clientX / innerWidth - 0.5; meta.y = e.clientY / innerHeight - 0.5; };
    const vigia = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(cuadro);
      if (visible) cuadro = requestAnimationFrame(animar);
    });
    vigia.observe(lienzo);
    addEventListener("pointermove", mover, { passive: true });
    return () => { visible = false; cancelAnimationFrame(cuadro); tam.disconnect(); vigia.disconnect(); removeEventListener("pointermove", mover); };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
