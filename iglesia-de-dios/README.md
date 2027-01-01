# Iglesia de Dios (7° día) · Plataforma web

Sitio público, portal de miembros «Mi Iglesia» y panel de administración.
Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion y Supabase (cuentas, base de datos y archivos).

## Qué incluye

| Área | Dirección | Para quién |
| --- | --- | --- |
| Sitio público | `/`, `/nosotros`, `/eventos`, `/predicaciones`, `/biblioteca`, `/privacidad` | Todos |
| Cuentas | `/registro`, `/acceso`, `/recuperar` | Todos |
| Mi Iglesia | `/mi-iglesia` | Miembros con cuenta activa |
| Asistente | `/mi-iglesia/asistente` | Miembros con cuenta activa, dentro de su límite diario |
| Administración | `/admin` | Líderes de oración, editores y administradores, cada uno con sus secciones |

## Verlo en tu computadora

Necesitas Node.js 20.9 o posterior.

```bash
npm install
```

```bash
npm run dev
```

Abre <http://localhost:3000>. Sin Supabase, el sitio público funciona con contenido marcado como «Ejemplo», y los formularios avisan que el portal todavía no está conectado.

## Conectar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. Copia `.env.example` como `.env.local` y escribe la URL del proyecto y la clave **publicable**. Nunca uses aquí la clave secreta: el sitio no la necesita.
3. Crea las tablas, los permisos y los espacios de archivos:

   ```bash
   npx supabase link --project-ref TU_PROYECTO
   ```

   ```bash
   npx supabase db push --include-seed
   ```

   `--include-seed` carga el contenido de ejemplo. Quítalo para empezar en blanco.
4. En **Authentication → URL Configuration**, pon la dirección pública en *Site URL* y agrega `https://tu-dominio/**` en *Redirect URLs*.
5. En **Authentication → Email Templates**, pega `supabase/templates/confirmacion.html` en *Confirm signup* y `supabase/templates/recuperacion.html` en *Reset password*. Deja activada la confirmación por correo y pide contraseñas de al menos 8 caracteres.
6. En **Authentication → SMTP Settings**, conecta un servicio de correo. El que trae Supabase solo escribe a los integrantes de tu organización de Supabase, y muy pocos mensajes por hora.

   Mientras no tengas ese servicio, puedes apagar *Confirm email* en **Authentication → Sign In / Providers** para que la gente se registre solo con correo y contraseña. Conserva entonces la aprobación de cuentas en Ajustes, y vuelve a encenderlo antes de abrir el sitio al público.

### Primer administrador

Regístrate en `/registro`, confirma tu correo y ejecuta esto una sola vez en el **SQL Editor** de Supabase:

```sql
update perfiles set rol = 'admin', estado = 'activo' where correo = 'tu-correo@ejemplo.com';
```

Los demás roles se asignan desde **Administración → Usuarios**.

## Publicar en Vercel

1. Importa el repositorio y elige `iglesia-de-dios` como *Root Directory*.
2. Agrega las cuatro primeras variables de `.env.example`. `NEXT_PUBLIC_SITIO_URL` es la dirección pública, sin diagonal final.
3. Publica. Si cambias una variable, vuelve a publicar: se leen al compilar.

## Poner los datos reales

Todo se hace desde la administración, sin tocar código:

- **Ajustes**: nombre, dirección, horarios, contacto, pastor, redes, transmisión y versículo. Lo vacío aparece como «Por confirmar».
- **Eventos, Predicaciones, Biblioteca y Anuncios**: contenido propio.
- **Ajustes → Borrar contenido de ejemplo**: retira los ejemplos y conserva lo que hayas editado.

Las fotografías están en `public/fotos`; son ilustrativas (origen en `CREDITOS.txt`). Para usar las tuyas, reemplaza cada archivo con el mismo nombre y ajusta su descripción en `src/lib/fotos.ts`. Quita entonces la nota «Las fotografías del sitio son ilustrativas» de `src/components/sitio/pie.tsx`.

## Activar el asistente

El chat responde con un modelo de inteligencia artificial de pago a través de [Vercel AI Gateway](https://vercel.com/docs/ai-gateway). Mientras no se active, su sección lo avisa y no hay ningún gasto.

1. En Vercel, abre **AI Gateway** y agrega una forma de pago o saldo.
2. En la misma sección, pon un **presupuesto mensual** al proyecto. Al agotarse, el asistente deja de responder; el resto del sitio sigue igual.
3. En el proyecto, agrega la variable `ASISTENTE_MODELO` con el identificador del catálogo de AI Gateway (`proveedor/modelo`) y vuelve a publicar. No hace falta ninguna clave: el sitio publicado en Vercel se identifica solo. Para usarlo en otro servidor o en tu computadora, define además `AI_GATEWAY_API_KEY`.

El modelo debe ser de Claude y aceptar razonamiento adaptable (`thinking: adaptive`).

En **Administración → Ajustes → Asistente** puedes pausarlo, cambiar el límite diario por persona y escribir lo que debe saber de la congregación. Conoce además los datos de Ajustes, las próximas actividades, los avisos, las predicaciones y los títulos de la biblioteca. Sus reglas de conducta están en `src/lib/asistente/instrucciones.ts`.

No recibe el nombre de quien pregunta ni puede leer peticiones, testimonios o cuentas. Las conversaciones no se guardan.

## Roles y privacidad

| Rol | Puede |
| --- | --- |
| Miembro | Usar el portal, pedir oración y enviar testimonios |
| Líder de oración | Además, leer y responder las peticiones compartidas |
| Editor | Además de miembro, publicar contenido y revisar testimonios. No ve peticiones |
| Administrador | Todo lo anterior, más usuarios y ajustes |

- Las cuentas nuevas esperan aprobación. Se puede cambiar en Ajustes.
- Una petición **privada** solo la lee quien la escribió; ni los administradores pueden abrirla desde el sitio. Quien tenga acceso directo a la base de datos en Supabase sí podría verla.
- Los permisos se aplican en la base de datos (Row Level Security), no solo en las pantallas. Los archivos reservados se entregan con enlaces temporales.
- Las estadísticas son totales; no registran qué hizo cada persona.

El aviso de `/privacidad` es una base. Complétalo y revísalo con un asesor legal antes de publicar.

## Comprobar

```bash
npm run lint && npm run tipos && npm test
```

Las pruebas de permisos crean y borran cuentas, así que solo corren contra una base local (requieren Docker):

```bash
npx supabase start
```

```bash
npm run test:seguridad
```

## Dónde está cada cosa

```
src/app          páginas: (sitio), (acceso), mi-iglesia, admin
src/components   marca, ui, sitio, contenido, portal, admin
src/lib          datos, acciones del servidor, sesión y fechas
supabase         tablas, permisos, plantillas de correo y ejemplos
scripts          genera los ejemplos (db:semilla) y los íconos (iconos)
tests            pruebas de unidad y de permisos
```
