"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { EnlaceBoton } from "@/components/ui/boton";
import { Campo, Casilla, Enviar, Formulario, Mensaje } from "@/components/ui/formulario";
import { cambiarContrasena, iniciarSesion, pedirRecuperacion, registrarse } from "@/lib/acciones/cuenta";

const enlace = "font-bold text-marino underline underline-offset-4 hover:text-acero";

export function FormularioAcceso() {
  const q = useSearchParams();
  return (
    <>
      {q.get("aviso") === "enlace-vencido" && <div className="mb-6"><Mensaje ok={false}>Ese enlace ya se usó o venció. Si tu correo ya está confirmado, entra con tu contraseña.</Mensaje></div>}
      <Formulario accion={iniciarSesion}>
        <input type="hidden" name="siguiente" value={q.get("siguiente") ?? "/mi-iglesia"} />
        <Campo etiqueta="Correo electrónico" nombre="correo" type="email" autoComplete="email" inputMode="email" required />
        <Campo etiqueta="Contraseña" nombre="contrasena" type="password" autoComplete="current-password" required />
        <Enviar className="w-full" enviando="Entrando…">Entrar</Enviar>
      </Formulario>
      <p className="mt-6"><Link href="/recuperar" className={enlace}>Olvidé mi contraseña</Link></p>
      <p className="mt-2 text-tenue">¿Aún no tienes cuenta? <Link href="/registro" className={enlace}>Crear cuenta</Link></p>
    </>
  );
}

function Confirmacion({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div role="status" className="rounded-panel bg-niebla p-8">
      <MailCheck className="size-10 text-oro-hondo" strokeWidth={1.5} aria-hidden />
      <h2 className="mt-4 text-2xl text-marino">{titulo}</h2>
      <p className="mt-2">{texto}</p>
      <p className="mt-4 text-sm text-tenue">Si no lo ves en unos minutos, revisa la carpeta de correo no deseado.</p>
    </div>
  );
}

export function FormularioRegistro() {
  const [enviado, setEnviado] = useState<string>();
  if (enviado) return <Confirmacion titulo="Revisa tu correo" texto={enviado} />;
  return (
    <>
      <Formulario accion={registrarse} sinExito alExito={(r) => setEnviado(r.mensaje)}>
        <Campo etiqueta="Nombre completo" nombre="nombre" autoComplete="name" required />
        <Campo etiqueta="Correo electrónico" nombre="correo" type="email" autoComplete="email" inputMode="email" required />
        <Campo etiqueta="Contraseña" nombre="contrasena" type="password" autoComplete="new-password" minLength={8} required ayuda="Al menos 8 caracteres." />
        <Casilla nombre="privacidad" required etiqueta={<>Leí el <Link href="/privacidad" target="_blank" className={enlace}>aviso de privacidad</Link> y acepto que se guarden mis datos, incluidos los relacionados con mi fe.</>} />
        <Enviar className="w-full" enviando="Creando tu cuenta…">Crear cuenta</Enviar>
      </Formulario>
      <p className="mt-6 text-tenue">¿Ya tienes cuenta? <Link href="/acceso" className={enlace}>Entrar</Link></p>
    </>
  );
}

export function FormularioRecuperar() {
  const [enviado, setEnviado] = useState<string>();
  if (enviado) return <Confirmacion titulo="Revisa tu correo" texto={enviado} />;
  return (
    <>
      <Formulario accion={pedirRecuperacion} sinExito alExito={(r) => setEnviado(r.mensaje)}>
        <Campo etiqueta="Correo electrónico" nombre="correo" type="email" autoComplete="email" inputMode="email" required />
        <Enviar className="w-full">Enviar enlace</Enviar>
      </Formulario>
      <p className="mt-6"><Link href="/acceso" className={enlace}>Volver a la pantalla de acceso</Link></p>
    </>
  );
}

export function FormularioContrasena({ alPortal = false }: { alPortal?: boolean }) {
  const [listo, setListo] = useState(false);
  return (
    <>
      <Formulario accion={cambiarContrasena} alExito={(_, f) => { f.reset(); setListo(true); }}>
        <Campo etiqueta="Contraseña nueva" nombre="contrasena" type="password" autoComplete="new-password" minLength={8} required ayuda="Al menos 8 caracteres." />
        <Campo etiqueta="Repite la contraseña" nombre="repetir" type="password" autoComplete="new-password" required />
        <Enviar enviando="Guardando…">Cambiar contraseña</Enviar>
      </Formulario>
      {alPortal && listo && <div className="mt-6"><EnlaceBoton href="/mi-iglesia" variante="oro">Entrar a Mi Iglesia</EnlaceBoton></div>}
    </>
  );
}
