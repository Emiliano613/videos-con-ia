import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/marca/logo";
import { IconoRed } from "@/components/marca/redes";
import { Septimo } from "@/components/ui/piezas";
import type { Configuracion } from "@/lib/tipos";

const GRUPOS = [
  { titulo: "La iglesia", enlaces: [["/nosotros", "Quiénes somos"], ["/eventos", "Calendario"], ["/predicaciones", "Predicaciones"], ["/biblioteca", "Biblioteca"]] },
  { titulo: "Mi Iglesia", enlaces: [["/mi-iglesia", "Entrar al portal"], ["/registro", "Crear cuenta"], ["/mi-iglesia/oracion", "Pedir oración"], ["/privacidad", "Aviso de privacidad"]] },
] as const;

export function redesDe(c: Configuracion) {
  return ([["Facebook", c.facebook_url], ["YouTube", c.youtube_url], ["Instagram", c.instagram_url]] as const)
    .flatMap(([red, url]) => (url ? [{ red, url }] : []));
}

const digitos = (t: string) => t.replace(/[^\d+]/g, "");

export function Contacto({ c, claseIcono = "text-oro" }: { c: Configuracion; claseIcono?: string }) {
  const falta = <span className="opacity-70">Por confirmar</span>;
  return (
    <ul className="space-y-3.5">
      <li className="flex gap-3">
        <MapPin className={`mt-1 size-5 shrink-0 ${claseIcono}`} aria-hidden />
        <span><span className="sr-only">Dirección: </span>{c.direccion ? (c.mapa_url ? <a href={c.mapa_url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{c.direccion}</a> : c.direccion) : falta}</span>
      </li>
      <li className="flex gap-3">
        <Phone className={`mt-1 size-5 shrink-0 ${claseIcono}`} aria-hidden />
        <span className="flex flex-col">
          <span className="sr-only">Teléfono: </span>
          {c.telefono ? <a href={`tel:${digitos(c.telefono)}`} className="underline-offset-4 hover:underline">{c.telefono}</a> : !c.whatsapp && falta}
          {c.whatsapp && <a href={`https://wa.me/${digitos(c.whatsapp).replace("+", "")}`} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">WhatsApp {c.whatsapp}</a>}
        </span>
      </li>
      <li className="flex gap-3">
        <Mail className={`mt-1 size-5 shrink-0 ${claseIcono}`} aria-hidden />
        <span><span className="sr-only">Correo: </span>{c.correo ? <a href={`mailto:${c.correo}`} className="break-all underline-offset-4 hover:underline">{c.correo}</a> : falta}</span>
      </li>
    </ul>
  );
}

export function Pie({ c, anio }: { c: Configuracion; anio: string }) {
  const redes = redesDe(c);
  return (
    <footer className="fondo-noche no-imprimir mt-auto text-white/80">
      <div className="contenedor grid gap-12 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <Logo tono="blanco" className="h-12" />
          <p className="mt-6 max-w-xs font-titulo text-xl italic text-white">Unidos en fe, creciendo en Cristo</p>
          {redes.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {redes.map(({ red, url }) => (
                <li key={red}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={red} className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-oro hover:text-oro"><IconoRed red={red} /></a>
                </li>
              ))}
            </ul>
          )}
          {redes.length === 0 && <p className="mt-6 text-sm opacity-70">Redes sociales por confirmar</p>}
        </div>
        {GRUPOS.map((g) => (
          <nav key={g.titulo} aria-label={g.titulo}>
            <h2 className="text-lg text-white">{g.titulo}</h2>
            <ul className="mt-3">
              {g.enlaces.map(([href, texto]) => <li key={href}><Link href={href} className="inline-block py-1.5 transition-colors hover:text-oro">{texto}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="mb-4 text-lg text-white">Contacto</h2>
          <Contacto c={c} />
        </div>
      </div>
      <div className="contenedor"><div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-sm">
        <p>© {anio} {c.nombre_congregacion ?? "Iglesia de Dios (7° día)"}<span className="block opacity-70">Las fotografías del sitio son ilustrativas.</span></p>
        <Septimo className="text-white" />
      </div></div>
    </footer>
  );
}
