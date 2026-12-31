import { CalendarHeart, Church, HandHeart, Megaphone, Mic, Users } from "lucide-react";
import type { TipoEvento } from "@/lib/tipos";

const ICONOS = { culto: Church, reunion: Users, campana: Megaphone, ayuno: HandHeart, conferencia: Mic, especial: CalendarHeart };

export function IconoEvento({ tipo, className = "size-4" }: { tipo: TipoEvento; className?: string }) {
  const I = ICONOS[tipo];
  return <I className={className} aria-hidden />;
}
