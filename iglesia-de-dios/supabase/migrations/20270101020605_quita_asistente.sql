-- Se retira el asistente: su función, sus ajustes y el contador de uso.
drop function public.asistente_apartar();
drop table public.asistente_uso;
drop table public.asistente_ajustes;
