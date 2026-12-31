-- =====================================================================
-- Iglesia de Dios (7° día) · Esquema inicial
--
-- Principios:
--   1. Todas las tablas tienen RLS. La interfaz oculta botones, pero es la
--      base de datos la que decide quién puede leer o escribir.
--   2. El rol y el estado de una cuenta solo cambian mediante funciones
--      que comprueban que quien llama es administrador.
--   3. Una petición de oración "privada" solo la puede leer su autor.
--      Ni líderes ni administradores tienen acceso desde la aplicación.
-- =====================================================================

create schema if not exists privado;
grant usage on schema privado to anon, authenticated;

-- ---------------------------------------------------------------- Tipos
create type public.rol_usuario        as enum ('miembro', 'lider', 'editor', 'admin');
create type public.estado_cuenta      as enum ('pendiente', 'activo', 'suspendido');
create type public.tipo_evento        as enum ('culto', 'reunion', 'campana', 'ayuno', 'conferencia', 'especial');
create type public.categoria_documento as enum ('estudio', 'documento', 'reflexion', 'grupo', 'predicacion', 'recurso');
create type public.visibilidad_peticion as enum ('privada', 'lideres');
create type public.estado_peticion    as enum ('recibida', 'en_oracion', 'respondida', 'cerrada');
create type public.estado_testimonio  as enum ('pendiente', 'aprobado', 'rechazado');
create type public.tipo_actividad     as enum ('visita_portal', 'predicacion_vista', 'documento_descargado', 'evento_visto');

-- ------------------------------------------------------- Configuración
create table public.configuracion (
  id                 boolean primary key default true check (id),
  nombre_congregacion text,
  direccion          text,
  mapa_url           text check (mapa_url ~* '^https://'),
  telefono           text,
  whatsapp           text,
  correo             text,
  horarios           text,
  presentacion       text,
  pastor_nombre      text,
  pastor_mensaje     text,
  pastor_foto        text,
  facebook_url       text check (facebook_url  ~* '^https://'),
  youtube_url        text check (youtube_url   ~* '^https://'),
  instagram_url      text check (instagram_url ~* '^https://'),
  transmision_url    text check (transmision_url ~* '^https://'),
  en_vivo            boolean not null default false,
  versiculo_texto    text not null default 'Crezcamos en todas cosas en aquel que es la cabeza, a saber, Cristo.',
  versiculo_cita     text not null default 'Efesios 4:15',
  aprobar_registros  boolean not null default true,
  actualizado_en     timestamptz not null default now()
);
insert into public.configuracion default values;

-- ------------------------------------------------------------ Perfiles
create table public.perfiles (
  id                     uuid primary key references auth.users (id) on delete cascade,
  nombre                 text not null check (char_length(nombre) between 2 and 120),
  correo                 text not null,
  telefono               text check (char_length(telefono) <= 30),
  acerca                 text check (char_length(acerca) <= 500),
  rol                    public.rol_usuario not null default 'miembro',
  estado                 public.estado_cuenta not null default 'pendiente',
  privacidad_aceptada_en timestamptz,
  creado_en              timestamptz not null default now(),
  actualizado_en         timestamptz not null default now()
);

-- ----------------------------------------------------------- Contenido
create table public.anuncios (
  id           uuid primary key default gen_random_uuid(),
  titulo       text not null check (char_length(titulo) between 3 and 160),
  contenido    text not null check (char_length(contenido) between 3 and 5000),
  importante   boolean not null default false,
  publicado    boolean not null default true,
  expira_en    date,
  es_ejemplo   boolean not null default false,
  autor_id     uuid default auth.uid() references public.perfiles (id) on delete set null,
  creado_en    timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

create table public.eventos (
  id           uuid primary key default gen_random_uuid(),
  titulo       text not null check (char_length(titulo) between 3 and 160),
  descripcion  text check (char_length(descripcion) <= 5000),
  tipo         public.tipo_evento not null,
  inicio       timestamptz not null,
  fin          timestamptz,
  todo_el_dia  boolean not null default false,
  lugar        text check (char_length(lugar) <= 240),
  enlace       text check (enlace ~* '^https://'),
  publico      boolean not null default true,
  publicado    boolean not null default true,
  es_ejemplo   boolean not null default false,
  autor_id     uuid default auth.uid() references public.perfiles (id) on delete set null,
  creado_en    timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  constraint fin_posterior check (fin is null or fin >= inicio)
);
create index eventos_inicio_idx on public.eventos (inicio);

create table public.predicaciones (
  id           uuid primary key default gen_random_uuid(),
  titulo       text not null check (char_length(titulo) between 3 and 160),
  predicador   text check (char_length(predicador) <= 120),
  pasaje       text check (char_length(pasaje) <= 120),
  serie        text check (char_length(serie) <= 120),
  descripcion  text check (char_length(descripcion) <= 5000),
  fecha        date not null default current_date,
  video_url    text check (video_url ~* '^https://'),
  archivo_ruta text,
  publico      boolean not null default true,
  publicado    boolean not null default true,
  es_ejemplo   boolean not null default false,
  autor_id     uuid default auth.uid() references public.perfiles (id) on delete set null,
  creado_en    timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index predicaciones_fecha_idx on public.predicaciones (fecha desc);

create table public.documentos (
  id             uuid primary key default gen_random_uuid(),
  titulo         text not null check (char_length(titulo) between 3 and 160),
  descripcion    text check (char_length(descripcion) <= 2000),
  categoria      public.categoria_documento not null,
  contenido      text check (char_length(contenido) <= 60000),
  enlace         text check (enlace ~* '^https://'),
  archivo_ruta   text,
  archivo_nombre text,
  archivo_tamano bigint,
  publico        boolean not null default false,
  publicado      boolean not null default true,
  es_ejemplo     boolean not null default false,
  autor_id       uuid default auth.uid() references public.perfiles (id) on delete set null,
  creado_en      timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index documentos_categoria_idx on public.documentos (categoria, creado_en desc);

-- ------------------------------------------------ Peticiones de oración
create table public.peticiones (
  id           uuid primary key default gen_random_uuid(),
  folio        bigint generated always as identity,
  usuario_id   uuid not null default auth.uid() references public.perfiles (id) on delete cascade,
  autor_nombre text not null default '',
  asunto       text not null check (char_length(asunto) between 3 and 120),
  contenido    text not null check (char_length(contenido) between 5 and 3000),
  visibilidad  public.visibilidad_peticion not null default 'privada',
  estado       public.estado_peticion not null default 'recibida',
  creado_en    timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index peticiones_usuario_idx on public.peticiones (usuario_id, creado_en desc);

create table public.respuestas_peticion (
  id           uuid primary key default gen_random_uuid(),
  peticion_id  uuid not null references public.peticiones (id) on delete cascade,
  autor_id     uuid default auth.uid() references public.perfiles (id) on delete set null,
  autor_nombre text not null default '',
  mensaje      text not null check (char_length(mensaje) between 2 and 2000),
  creado_en    timestamptz not null default now()
);
create index respuestas_peticion_idx on public.respuestas_peticion (peticion_id, creado_en);

-- --------------------------------------------------------- Testimonios
create table public.testimonios (
  id             uuid primary key default gen_random_uuid(),
  usuario_id     uuid default auth.uid() references public.perfiles (id) on delete cascade,
  autor_nombre   text not null default '',
  titulo         text not null check (char_length(titulo) between 3 and 120),
  contenido      text not null check (char_length(contenido) between 20 and 5000),
  mostrar_nombre boolean not null default true,
  estado         public.estado_testimonio not null default 'pendiente',
  es_ejemplo     boolean not null default false,
  creado_en      timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index testimonios_estado_idx on public.testimonios (estado, creado_en desc);

-- Uso agregado: no guarda quién hizo cada cosa, solo qué y cuándo.
create table public.actividad (
  id        bigint generated always as identity primary key,
  tipo      public.tipo_actividad not null,
  objeto_id uuid,
  creado_en timestamptz not null default now()
);
create index actividad_fecha_idx on public.actividad (creado_en desc, tipo);

-- =====================================================================
-- Funciones auxiliares (fuera del esquema expuesto por la API)
-- =====================================================================
create function privado.esta_activo() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfiles
                 where id = (select auth.uid()) and estado = 'activo');
$$;

create function privado.tiene_rol(variadic roles public.rol_usuario[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfiles
                 where id = (select auth.uid()) and estado = 'activo' and rol = any (roles));
$$;

create function privado.marcar_actualizacion() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.actualizado_en := now();
  return new;
end $$;

create trigger t_actualiza before update on public.configuracion for each row execute function privado.marcar_actualizacion();
create trigger t_actualiza before update on public.perfiles      for each row execute function privado.marcar_actualizacion();
create trigger t_actualiza before update on public.anuncios      for each row execute function privado.marcar_actualizacion();
create trigger t_actualiza before update on public.eventos       for each row execute function privado.marcar_actualizacion();
create trigger t_actualiza before update on public.predicaciones for each row execute function privado.marcar_actualizacion();
create trigger t_actualiza before update on public.documentos    for each row execute function privado.marcar_actualizacion();
create trigger t_actualiza before update on public.peticiones    for each row execute function privado.marcar_actualizacion();
create trigger t_actualiza before update on public.testimonios   for each row execute function privado.marcar_actualizacion();

-- Alta de perfil al registrarse. El rol nunca se toma de los metadatos,
-- porque esos los escribe el propio usuario.
create function privado.crear_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_nombre text := left(trim(coalesce(new.raw_user_meta_data ->> 'nombre', '')), 120);
  v_aprobar boolean := (select aprobar_registros from public.configuracion);
begin
  insert into public.perfiles (id, nombre, correo, estado, privacidad_aceptada_en)
  values (
    new.id,
    case when char_length(v_nombre) >= 2 then v_nombre else 'Hermano(a)' end,
    coalesce(new.email, ''),
    case when v_aprobar then 'pendiente' else 'activo' end::public.estado_cuenta,
    case when new.raw_user_meta_data ->> 'acepta_privacidad' = 'true' then now() end
  );
  return new;
end $$;
create trigger al_registrarse after insert on auth.users
  for each row execute function privado.crear_perfil();

create function privado.sincronizar_correo() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.perfiles set correo = coalesce(new.email, '') where id = new.id;
  return new;
end $$;
create trigger al_cambiar_correo after update of email on auth.users
  for each row when (old.email is distinct from new.email)
  execute function privado.sincronizar_correo();

-- Firma peticiones y respuestas con el nombre del perfil (no lo elige el cliente).
create function privado.firmar_peticion() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.autor_nombre := coalesce((select nombre from public.perfiles where id = new.usuario_id), '');
  if (select count(*) from public.peticiones
      where usuario_id = new.usuario_id and creado_en > now() - interval '1 day') >= 20 then
    raise exception 'limite_diario' using errcode = 'P0001';
  end if;
  return new;
end $$;
create trigger t_firma before insert on public.peticiones
  for each row execute function privado.firmar_peticion();

create function privado.firmar_respuesta() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.autor_nombre := coalesce((select nombre from public.perfiles where id = new.autor_id), '');
  return new;
end $$;
create trigger t_firma before insert on public.respuestas_peticion
  for each row execute function privado.firmar_respuesta();

create function privado.firmar_testimonio() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.usuario_id is not null then
    new.autor_nombre := case when new.mostrar_nombre
      then coalesce((select nombre from public.perfiles where id = new.usuario_id), '')
      else 'Anónimo' end;
  end if;
  return new;
end $$;
create trigger t_firma before insert or update of mostrar_nombre on public.testimonios
  for each row execute function privado.firmar_testimonio();

-- =====================================================================
-- Seguridad por fila
-- =====================================================================
alter table public.configuracion       enable row level security;
alter table public.perfiles            enable row level security;
alter table public.anuncios            enable row level security;
alter table public.eventos             enable row level security;
alter table public.predicaciones       enable row level security;
alter table public.documentos          enable row level security;
alter table public.peticiones          enable row level security;
alter table public.respuestas_peticion enable row level security;
alter table public.testimonios         enable row level security;
alter table public.actividad           enable row level security;

-- Partimos de cero y concedemos solo lo necesario.
revoke all on all tables in schema public from anon, authenticated;

grant select on public.configuracion, public.eventos, public.predicaciones, public.documentos to anon, authenticated;
grant update on public.configuracion to authenticated;
create policy "Datos públicos del sitio" on public.configuracion for select to anon, authenticated using (true);
create policy "Solo admin edita ajustes" on public.configuracion for update to authenticated
  using ((select privado.tiene_rol('admin'))) with check ((select privado.tiene_rol('admin')));

-- Perfiles: cada quien el suyo; admin ve todos. Solo tres columnas editables.
grant select on public.perfiles to authenticated;
grant update (nombre, telefono, acerca) on public.perfiles to authenticated;
create policy "Perfil propio o admin" on public.perfiles for select to authenticated
  using (id = (select auth.uid()) or (select privado.tiene_rol('admin')));
create policy "Editar perfil propio" on public.perfiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Anuncios: solo miembros activos.
grant select, insert, update, delete on public.anuncios to authenticated;
create policy "Miembros leen avisos vigentes" on public.anuncios for select to authenticated
  using ((publicado and (expira_en is null or expira_en >= current_date) and (select privado.esta_activo()))
         or (select privado.tiene_rol('editor', 'admin')));
create policy "Editores crean avisos"  on public.anuncios for insert to authenticated with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores cambian avisos" on public.anuncios for update to authenticated
  using ((select privado.tiene_rol('editor', 'admin'))) with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores borran avisos" on public.anuncios for delete to authenticated using ((select privado.tiene_rol('editor', 'admin')));

-- Eventos, predicaciones y documentos: público / miembros / editores.
grant insert, update, delete on public.eventos, public.predicaciones, public.documentos to authenticated;

create policy "Eventos públicos" on public.eventos for select to anon using (publicado and publico);
create policy "Eventos para miembros" on public.eventos for select to authenticated
  using ((publicado and (publico or (select privado.esta_activo()))) or (select privado.tiene_rol('editor', 'admin')));
create policy "Editores crean eventos"  on public.eventos for insert to authenticated with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores cambian eventos" on public.eventos for update to authenticated
  using ((select privado.tiene_rol('editor', 'admin'))) with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores borran eventos" on public.eventos for delete to authenticated using ((select privado.tiene_rol('editor', 'admin')));

create policy "Predicaciones públicas" on public.predicaciones for select to anon using (publicado and publico);
create policy "Predicaciones para miembros" on public.predicaciones for select to authenticated
  using ((publicado and (publico or (select privado.esta_activo()))) or (select privado.tiene_rol('editor', 'admin')));
create policy "Editores crean predicaciones"  on public.predicaciones for insert to authenticated with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores cambian predicaciones" on public.predicaciones for update to authenticated
  using ((select privado.tiene_rol('editor', 'admin'))) with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores borran predicaciones" on public.predicaciones for delete to authenticated using ((select privado.tiene_rol('editor', 'admin')));

create policy "Documentos públicos" on public.documentos for select to anon using (publicado and publico);
create policy "Documentos para miembros" on public.documentos for select to authenticated
  using ((publicado and (publico or (select privado.esta_activo()))) or (select privado.tiene_rol('editor', 'admin')));
create policy "Editores crean documentos"  on public.documentos for insert to authenticated with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores cambian documentos" on public.documentos for update to authenticated
  using ((select privado.tiene_rol('editor', 'admin'))) with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Editores borran documentos" on public.documentos for delete to authenticated using ((select privado.tiene_rol('editor', 'admin')));

-- Peticiones: el autor siempre; líderes y admin SOLO si el autor las compartió.
-- No hay permiso de UPDATE directo: los cambios pasan por funciones.
grant select, delete on public.peticiones to authenticated;
grant insert (asunto, contenido, visibilidad) on public.peticiones to authenticated;
create policy "Autor lee sus peticiones" on public.peticiones for select to authenticated
  using (usuario_id = (select auth.uid()));
create policy "Líderes leen las compartidas" on public.peticiones for select to authenticated
  using (visibilidad = 'lideres' and (select privado.tiene_rol('lider', 'admin')));
create policy "Miembros activos envían peticiones" on public.peticiones for insert to authenticated
  with check (usuario_id = (select auth.uid()) and (select privado.esta_activo()));
create policy "Autor borra sus peticiones" on public.peticiones for delete to authenticated
  using (usuario_id = (select auth.uid()));

grant select on public.respuestas_peticion to authenticated;
grant insert (peticion_id, mensaje) on public.respuestas_peticion to authenticated;
-- La subconsulta respeta la RLS de peticiones: si no puedes ver la petición, no ves sus respuestas.
create policy "Leer respuestas de peticiones visibles" on public.respuestas_peticion for select to authenticated
  using (exists (select 1 from public.peticiones p where p.id = peticion_id));
create policy "Líderes responden peticiones compartidas" on public.respuestas_peticion for insert to authenticated
  with check (autor_id = (select auth.uid()) and (select privado.tiene_rol('lider', 'admin'))
              and exists (select 1 from public.peticiones p where p.id = peticion_id and p.visibilidad = 'lideres'));

-- Testimonios: la tabla solo la ven su autor y los editores. El resto usa la
-- función testimonios_publicados(), que no revela el id del autor.
grant select, delete on public.testimonios to authenticated;
grant insert (titulo, contenido, mostrar_nombre) on public.testimonios to authenticated;
grant update (estado) on public.testimonios to authenticated;
create policy "Autor o editores leen testimonios" on public.testimonios for select to authenticated
  using (usuario_id = (select auth.uid()) or (select privado.tiene_rol('editor', 'admin')));
create policy "Miembros envían testimonios" on public.testimonios for insert to authenticated
  with check (usuario_id = (select auth.uid()) and estado = 'pendiente' and (select privado.esta_activo()));
create policy "Editores moderan testimonios" on public.testimonios for update to authenticated
  using ((select privado.tiene_rol('editor', 'admin'))) with check ((select privado.tiene_rol('editor', 'admin')));
create policy "Autor o editores borran testimonios" on public.testimonios for delete to authenticated
  using (usuario_id = (select auth.uid()) or (select privado.tiene_rol('editor', 'admin')));

-- actividad: sin permisos directos para nadie; solo mediante funciones.

-- =====================================================================
-- Funciones públicas (RPC)
-- =====================================================================
create function public.testimonios_publicados()
returns table (id uuid, titulo text, contenido text, autor_nombre text, es_ejemplo boolean, creado_en timestamptz)
language sql stable security definer set search_path = '' as $$
  select t.id, t.titulo, t.contenido, t.autor_nombre, t.es_ejemplo, t.creado_en
  from public.testimonios t
  where t.estado = 'aprobado' and privado.esta_activo()
  order by t.creado_en desc
  limit 100;
$$;

create function public.cambiar_visibilidad_peticion(p_id uuid, p_visibilidad public.visibilidad_peticion)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.peticiones set visibilidad = p_visibilidad
  where id = p_id and usuario_id = (select auth.uid()) and privado.esta_activo();
  if not found then raise exception 'sin_permiso' using errcode = '42501'; end if;
end $$;

-- El autor puede marcar su petición como respondida, cerrada o reabrirla;
-- los líderes pueden mover el estado de las peticiones compartidas.
create function public.cambiar_estado_peticion(p_id uuid, p_estado public.estado_peticion)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.peticiones set estado = p_estado
  where id = p_id and (
    (usuario_id = (select auth.uid()) and privado.esta_activo())
    or (visibilidad = 'lideres' and privado.tiene_rol('lider', 'admin'))
  );
  if not found then raise exception 'sin_permiso' using errcode = '42501'; end if;
end $$;

create function public.admin_actualizar_usuario(p_id uuid, p_rol public.rol_usuario, p_estado public.estado_cuenta)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not privado.tiene_rol('admin') then raise exception 'sin_permiso' using errcode = '42501'; end if;
  -- Serializa los cambios de administradores para que nunca quede el sitio sin uno.
  perform pg_advisory_xact_lock(hashtext('admins'));
  if (p_rol <> 'admin' or p_estado <> 'activo') and not exists (
    select 1 from public.perfiles where rol = 'admin' and estado = 'activo' and id <> p_id
  ) then raise exception 'ultimo_admin' using errcode = 'P0001'; end if;
  update public.perfiles set rol = p_rol, estado = p_estado where id = p_id;
  if not found then raise exception 'no_encontrado' using errcode = 'P0002'; end if;
end $$;

create function public.admin_eliminar_usuario(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not privado.tiene_rol('admin') then raise exception 'sin_permiso' using errcode = '42501'; end if;
  perform pg_advisory_xact_lock(hashtext('admins'));
  if not exists (select 1 from public.perfiles where rol = 'admin' and estado = 'activo' and id <> p_id)
    then raise exception 'ultimo_admin' using errcode = 'P0001'; end if;
  delete from auth.users where id = p_id;
end $$;

-- Derecho de cancelación: cada persona puede borrar su cuenta y sus datos.
create function public.eliminar_mi_cuenta()
returns void language plpgsql security definer set search_path = '' as $$
declare yo uuid := (select auth.uid());
begin
  if yo is null then raise exception 'sin_permiso' using errcode = '42501'; end if;
  perform pg_advisory_xact_lock(hashtext('admins'));
  if exists (select 1 from public.perfiles where id = yo and rol = 'admin')
     and not exists (select 1 from public.perfiles where rol = 'admin' and estado = 'activo' and id <> yo)
    then raise exception 'ultimo_admin' using errcode = 'P0001'; end if;
  delete from auth.users where id = yo;
end $$;

create function public.registrar_actividad(p_tipo public.tipo_actividad, p_objeto uuid default null)
returns void language sql security definer set search_path = '' as $$
  insert into public.actividad (tipo, objeto_id) values (p_tipo, p_objeto);
$$;

create function public.estadisticas()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not privado.tiene_rol('editor', 'admin') then raise exception 'sin_permiso' using errcode = '42501'; end if;
  return jsonb_build_object(
    'miembros_activos',    (select count(*) from public.perfiles where estado = 'activo'),
    'cuentas_pendientes',  (select count(*) from public.perfiles where estado = 'pendiente'),
    'eventos_proximos',    (select count(*) from public.eventos where publicado and inicio >= now()),
    'predicaciones',       (select count(*) from public.predicaciones where publicado),
    'documentos',          (select count(*) from public.documentos where publicado),
    'testimonios_pendientes', (select count(*) from public.testimonios where estado = 'pendiente'),
    'peticiones_compartidas', (select count(*) from public.peticiones where visibilidad = 'lideres' and estado in ('recibida', 'en_oracion')),
    'uso_diario', (
      select coalesce(jsonb_agg(jsonb_build_object('dia', d.dia, 'visitas', d.visitas, 'predicaciones', d.predicaciones, 'descargas', d.descargas) order by d.dia), '[]')
      from (
        select g::date as dia,
          count(a.id) filter (where a.tipo = 'visita_portal')        as visitas,
          count(a.id) filter (where a.tipo = 'predicacion_vista')    as predicaciones,
          count(a.id) filter (where a.tipo = 'documento_descargado') as descargas
        from generate_series(current_date - 29, current_date, interval '1 day') g
        left join public.actividad a on a.creado_en >= g and a.creado_en < g + interval '1 day'
        group by g
      ) d),
    'mas_vistas', (
      select coalesce(jsonb_agg(jsonb_build_object('titulo', m.titulo, 'total', m.total) order by m.total desc), '[]')
      from (
        select p.titulo, count(*) as total
        from public.actividad a join public.predicaciones p on p.id = a.objeto_id
        where a.tipo = 'predicacion_vista' and a.creado_en > now() - interval '30 days'
        group by p.id, p.titulo order by count(*) desc limit 5
      ) m)
  );
end $$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.testimonios_publicados(),
  public.cambiar_visibilidad_peticion(uuid, public.visibilidad_peticion),
  public.cambiar_estado_peticion(uuid, public.estado_peticion),
  public.admin_actualizar_usuario(uuid, public.rol_usuario, public.estado_cuenta),
  public.admin_eliminar_usuario(uuid),
  public.eliminar_mi_cuenta(),
  public.estadisticas()
to authenticated;
grant execute on function public.registrar_actividad(public.tipo_actividad, uuid) to anon, authenticated;

revoke execute on all functions in schema privado from public;
grant execute on function privado.esta_activo(), privado.tiene_rol(public.rol_usuario[]) to anon, authenticated;

-- =====================================================================
-- Almacenamiento
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('documentos', 'documentos', false, 52428800, array[
    'application/pdf', 'application/epub+zip', 'text/plain', 'image/jpeg', 'image/png', 'image/webp', 'audio/mpeg',
    'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation']),
  ('predicaciones', 'predicaciones', false, 52428800, array['video/mp4', 'video/webm', 'audio/mpeg', 'audio/mp4', 'audio/ogg']),
  ('imagenes', 'imagenes', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- Leer un archivo exige poder leer la fila que lo publica (misma RLS).
create policy "Leer archivos de documentos visibles" on storage.objects for select to anon, authenticated
  using (bucket_id = 'documentos' and exists (select 1 from public.documentos d where d.archivo_ruta = name));
create policy "Leer archivos de predicaciones visibles" on storage.objects for select to anon, authenticated
  using (bucket_id = 'predicaciones' and exists (select 1 from public.predicaciones p where p.archivo_ruta = name));
create policy "Editores leen archivos" on storage.objects for select to authenticated
  using (bucket_id in ('documentos', 'predicaciones', 'imagenes') and (select privado.tiene_rol('editor', 'admin')));
create policy "Editores suben archivos" on storage.objects for insert to authenticated
  with check (bucket_id in ('documentos', 'predicaciones', 'imagenes') and (select privado.tiene_rol('editor', 'admin')));
create policy "Editores borran archivos" on storage.objects for delete to authenticated
  using (bucket_id in ('documentos', 'predicaciones', 'imagenes') and (select privado.tiene_rol('editor', 'admin')));
