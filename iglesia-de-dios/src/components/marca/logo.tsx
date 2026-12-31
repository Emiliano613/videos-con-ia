import Image from "next/image";

/** Logotipo oficial, vectorizado del original. */
export function Logo({ tono = "marino", className = "h-9", prioridad = false }: { tono?: "marino" | "blanco"; className?: string; prioridad?: boolean }) {
  return <Image src={`/marca/logo-${tono}.svg`} alt="Iglesia de Dios (7° día)" width={580} height={113} unoptimized loading={prioridad ? "eager" : "lazy"} className={`w-auto ${className}`} />;
}

export function Emblema({ tono = "marino", className = "h-8" }: { tono?: "marino" | "blanco"; className?: string }) {
  return <Image src={`/marca/emblema-${tono}.svg`} alt="" width={128} height={81} unoptimized className={`w-auto ${className}`} />;
}
