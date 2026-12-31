"use client";

import { Printer } from "lucide-react";
import { Boton } from "@/components/ui/boton";

export const BotonImprimir = () => (
  <Boton variante="suave" tamano="s" onClick={() => print()}><Printer className="size-4" aria-hidden /> Imprimir o guardar en PDF</Boton>
);
