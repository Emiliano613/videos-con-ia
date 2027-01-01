-- Asistente con inteligencia artificial para miembros.
-- Las conversaciones NO se guardan. Solo se cuenta cuántas preguntas hizo hoy cada persona, para respetar el límite diario.
create table public.asistente_ajustes (
  id             boolean primary key default true check (id),
  activo         boolean not null default true,
  limite_diario  integer not null default 20 check (limite_diario between 1 and 200),
  notas          text check (char_length(notas) <= 6000),
  actualizado_en timestamptz not null default now()
);
insert into public.asistente_ajustes default values;

create table public.asistente_uso (
  usuario_id uuid primary key references public.perfiles (id) on delete cascade,
  dia        date not null,
  cantidad   integer not null
);

create trigger t_actualiza before update on public.asistente_ajustes for each row execute function privado.marcar_actualizacion();

alter table public.asistente_ajustes enable row level security;
alter table public.asistente_uso     enable row level security;
revoke all on public.asistente_ajustes, public.asistente_uso from anon, authenticated;

grant select on public.asistente_ajustes to authenticated;
grant update (activo, limite_diario, notas) on public.asistente_ajustes to authenticated;
create policy "Miembros leen los ajustes del asistente" on public.asistente_ajustes for select to authenticated
  using ((select privado.esta_activo()));
create policy "Solo admin cambia el asistente" on public.asistente_ajustes for update to authenticated
  using ((select privado.tiene_rol('admin'))) with check ((select privado.tiene_rol('admin')));

-- Aparta una pregunta del día y devuelve cuántas quedan; -1 si ya no hay, null si está en pausa.
-- asistente_uso no tiene permisos propios: esta función es la única forma de tocarla, y nunca descuenta.
create function public.asistente_apartar()
returns integer language plpgsql security definer set search_path = '' as $$
declare
  yo uuid := (select auth.uid());
  hoy date := (now() at time zone 'America/Mexico_City')::date;
  a public.asistente_ajustes;
  usadas integer;
begin
  if not privado.esta_activo() then raise exception 'sin_permiso' using errcode = '42501'; end if;
  select * into a from public.asistente_ajustes;
  if not a.activo then return null; end if;
  insert into public.asistente_uso as u (usuario_id, dia, cantidad) values (yo, hoy, 1)
  on conflict (usuario_id) do update
    set cantidad = case when u.dia = excluded.dia then u.cantidad + 1 else 1 end, dia = excluded.dia
    where u.dia <> excluded.dia or u.cantidad < a.limite_diario
  returning cantidad into usadas;
  return case when usadas is null then -1 else greatest(a.limite_diario - usadas, 0) end;
end $$;

revoke execute on function public.asistente_apartar() from public, anon;
grant execute on function public.asistente_apartar() to authenticated;
