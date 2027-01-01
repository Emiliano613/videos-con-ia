-- La biblioteca se divide por grupos de la iglesia. Lo que no es de un grupo queda en "general".
create type public.grupo_iglesia as enum ('general', 'parvulos', 'adolescentes', 'jovenes', 'varones', 'femenil', 'adultos_mayores');

alter table public.documentos add column grupo public.grupo_iglesia not null default 'general';
create index documentos_grupo_idx on public.documentos (grupo, creado_en desc);
