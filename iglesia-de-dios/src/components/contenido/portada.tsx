import Image from "next/image";
import { Play } from "lucide-react";
import type { Predicacion } from "@/lib/tipos";
import { leerVideo } from "@/lib/video";

/** Portada de una predicación: la miniatura de YouTube o, si no hay, una cubierta con el pasaje sobre el globo del emblema. */
export function Portada({ p, sizes = "(min-width: 1024px) 33vw, 100vw", grande = false }: { p: Predicacion; sizes?: string; grande?: boolean }) {
  const miniatura = leerVideo(p.video_url)?.miniatura;
  return (
    <div className="relative aspect-video overflow-hidden rounded-panel bg-abismo text-white [container-type:inline-size]">
      {miniatura ? (
        <Image src={miniatura} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 ease-sereno group-hover:scale-105" />
      ) : (
        <>
          <svg viewBox="0 0 320 180" aria-hidden preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full transition-transform duration-1000 ease-sereno group-hover:scale-110">
            <defs>
              <radialGradient id="cielo" cx="0.85" cy="0" r="1.1"><stop stopColor="#2b4d73" /><stop offset="1" stopColor="#0a2039" stopOpacity="0" /></radialGradient>
            </defs>
            <rect width="320" height="180" fill="url(#cielo)" />
            <g fill="none" stroke="#f0d9a4" strokeOpacity="0.34" strokeWidth="0.7">
              {[170, 138, 92, 34].map((r) => <ellipse key={r} cx="270" cy="96" rx={r} ry="122" />)}
              {[-78, -40, 0, 40, 78].map((y) => { const x = 170 * Math.sqrt(1 - (y / 122) ** 2); return <path key={y} d={`M${(270 - x).toFixed(1)} ${96 + y}Q270 ${96 + y * 1.18} ${(270 + x).toFixed(1)} ${96 + y}`} />; })}
            </g>
          </svg>
          <p className={`absolute bottom-0 left-0 max-w-[80%] p-[6cqw] font-titulo italic leading-[1.05] ${grande ? "text-[7cqw]" : "text-[8.5cqw]"}`}>{p.pasaje ?? p.titulo}</p>
        </>
      )}
      <span className="cristal absolute right-[5cqw] top-[5cqw] grid size-12 place-items-center rounded-full transition-transform duration-500 ease-sereno group-hover:scale-110"><Play className="ml-0.5 size-5 fill-current" aria-hidden /></span>
    </div>
  );
}
