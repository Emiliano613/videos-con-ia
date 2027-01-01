import type { Metadata } from "next";
import { TextoLargo } from "@/components/ui/piezas";
import { obtenerConfiguracion } from "@/lib/datos/publico";

export const metadata: Metadata = { title: "Aviso de privacidad", description: "Qué datos guardamos, para qué los usamos y cómo puedes corregirlos o eliminarlos." };

export default async function Privacidad() {
  const c = await obtenerConfiguracion();
  const responsable = c.nombre_congregacion ?? "la congregación Iglesia de Dios (7° día) que administra este sitio [nombre legal por confirmar]";
  const domicilio = c.direccion ?? "[domicilio por confirmar]";
  const correo = c.correo ?? "[correo de contacto por confirmar]";
  const texto = `Este aviso explica qué información guarda este sitio, para qué se usa y cómo puedes controlarla. Está escrito para leerse en unos minutos.

## Quién es responsable de tus datos

El responsable es ${responsable}, con domicilio en ${domicilio}. Para cualquier asunto sobre tus datos escribe a ${correo}.

## Qué información guardamos

- De tu cuenta: nombre, correo electrónico y contraseña. La contraseña se guarda cifrada y nadie puede leerla.
- De tu perfil, solo si la escribes: teléfono y una breve presentación.
- Lo que envías: peticiones de oración y testimonios.
- Uso del sitio: cuántas visitas, reproducciones y descargas hay en total. No registramos quién las hizo.

Tus peticiones y testimonios pueden revelar creencias religiosas, estado de salud u otros datos sensibles. Por eso pedimos tu consentimiento expreso al crear la cuenta y te recomendamos no incluir datos de otras personas sin su permiso.

## Para qué la usamos

- Darte acceso a Mi Iglesia y mantener segura tu cuenta.
- Compartir contigo avisos, actividades y materiales de la congregación.
- Atender las peticiones de oración que decidas compartir.

No vendemos tus datos, no los usamos para publicidad y no los transferimos a terceros con fines comerciales.

## Quién puede leer tus peticiones de oración

- Privada: solo tú. Ni los líderes ni los administradores pueden abrirla desde este sitio.
- Compartida con los líderes: tú, los líderes de oración y los administradores autorizados.

Puedes cambiar una petición de compartida a privada, o eliminarla, en cualquier momento. Las peticiones nunca aparecen en las páginas públicas. La persona que administra técnicamente la base de datos podría acceder a ella por motivos de mantenimiento, y está obligada a guardar confidencialidad.

## Testimonios

Un testimonio se muestra a los miembros únicamente después de que un editor lo aprueba. Tú decides si aparece con tu nombre o como anónimo.

## Asistente con inteligencia artificial

Mi Iglesia puede ofrecer un asistente para resolver dudas. Usarlo es voluntario. Cuando le escribes, tu pregunta y los mensajes recientes de esa conversación se envían a Vercel y al proveedor del modelo de inteligencia artificial, que los procesan para generar la respuesta y pueden conservarlos por un tiempo limitado, por lo general hasta 30 días, por seguridad y según sus propias políticas.

- No enviamos tu nombre, tu correo, tus peticiones ni tus testimonios.
- Este sitio no guarda la conversación: desaparece al cerrar o recargar la página. Solo contamos cuántas preguntas hiciste en el día, para aplicar el límite de uso.
- Evita escribir datos de salud, datos de otras personas u otra información privada.
- Las respuestas son automáticas, pueden tener errores y no representan la postura oficial de la iglesia.

## Dónde se guarda la información

Los datos y archivos se almacenan en Supabase, un proveedor de base de datos en la nube, con conexión cifrada y permisos por usuario. Los videos incrustados provienen de YouTube y Facebook: esas empresas reciben datos tuyos solo cuando presionas reproducir o abres una transmisión en vivo, y aplican sus propias políticas.

## Cookies

Usamos únicamente las cookies necesarias para mantener tu sesión iniciada. No usamos cookies de publicidad ni de seguimiento.

## Tus derechos

Puedes acceder a tus datos, corregirlos, cancelarlos u oponerte a su uso.

- Corrige tu información en Mi Iglesia, sección Perfil.
- Elimina tu cuenta en esa misma sección. Se borran de inmediato tu perfil, tus peticiones y tus testimonios.
- Para cualquier otra solicitud, escribe a ${correo}.

## Menores de edad

Las cuentas de menores de edad deben crearse con el conocimiento y la autorización de su madre, padre o tutor.

## Cambios a este aviso

Si cambiamos la forma en que usamos tus datos, publicaremos aquí la nueva versión y lo avisaremos dentro de Mi Iglesia.`;
  return (
    <div className="contenedor py-14 sm:py-20">
      <div className="max-w-[46rem]">
        <h1 className="titulo-l mb-10 text-marino">Aviso de privacidad</h1>
        <TextoLargo texto={texto} />
        <p className="mt-12 rounded-campo bg-niebla px-5 py-4 text-sm text-tenue">Este texto es una base redactada para el sitio. Antes de publicarlo, la congregación debe completar los datos marcados como “por confirmar” y revisarlo con un asesor legal de su país.</p>
      </div>
    </div>
  );
}
