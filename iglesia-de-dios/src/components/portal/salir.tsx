import { LogOut } from "lucide-react";
import { Boton } from "@/components/ui/boton";
import { cerrarSesion } from "@/lib/acciones/cuenta";

export function BotonSalir({ variante = "linea" }: { variante?: "linea" | "cristal" }) {
  return <form action={cerrarSesion}><Boton type="submit" variante={variante} tamano="m"><LogOut className="size-4" aria-hidden /> Cerrar sesión</Boton></form>;
}
