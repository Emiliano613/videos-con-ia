"use client";

import Image from "next/image";
import { useState } from "react";

/** Miniatura del video. Si el servicio externo no responde, se retira y deja ver la cubierta del pasaje. */
export function Miniatura({ src, sizes }: { src: string; sizes: string }) {
  const [falla, setFalla] = useState(false);
  if (falla) return null;
  return <Image src={src} alt="" fill sizes={sizes} onError={() => setFalla(true)} className="object-cover text-transparent transition-transform duration-700 ease-sereno group-hover:scale-105" />;
}
