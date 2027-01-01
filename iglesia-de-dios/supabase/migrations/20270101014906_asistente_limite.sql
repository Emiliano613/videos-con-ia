-- La cuota gratis del servicio es compartida: diez preguntas por persona al día como punto de partida.
alter table public.asistente_ajustes alter column limite_diario set default 10;
update public.asistente_ajustes set limite_diario = 10 where limite_diario = 20;
