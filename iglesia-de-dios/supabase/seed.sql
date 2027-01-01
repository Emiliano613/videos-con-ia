-- Generado por scripts/generar-semilla.mjs. No lo edites a mano.
-- Contenido de EJEMPLO: se puede borrar desde Administración → Ajustes.

insert into public.eventos (titulo, tipo, inicio, fin, todo_el_dia, descripcion, lugar, autor_id, es_ejemplo) values
  ('Culto de adoración', 'culto', (((now() at time zone 'America/Mexico_City')::date + (6 - extract(dow from (now() at time zone 'America/Mexico_City')::date)::int) + 0) + time '10:00') at time zone 'America/Mexico_City', (((now() at time zone 'America/Mexico_City')::date + (6 - extract(dow from (now() at time zone 'America/Mexico_City')::date)::int) + 0) + time '12:00') at time zone 'America/Mexico_City', false, 'Evento de ejemplo. Aquí aparecerá la descripción del culto: quién lo dirige, qué llevar y a quién preguntar si es tu primera visita.', null, null, true),
  ('Estudio bíblico en grupo', 'reunion', (((now() at time zone 'America/Mexico_City')::date + 3) + time '19:00') at time zone 'America/Mexico_City', (((now() at time zone 'America/Mexico_City')::date + 3) + time '20:30') at time zone 'America/Mexico_City', false, 'Evento de ejemplo. Puedes usar esta descripción para indicar el tema, la lectura previa y el material de la Biblioteca que se usará.', null, null, true),
  ('Ayuno congregacional', 'ayuno', (((now() at time zone 'America/Mexico_City')::date + 6) + time '00:00') at time zone 'America/Mexico_City', null, true, 'Evento de ejemplo. Aquí se explicará el motivo del ayuno y la hora en que la congregación se reúne para orar y entregarlo.', null, null, true),
  ('Reunión de jóvenes', 'reunion', (((now() at time zone 'America/Mexico_City')::date + 9) + time '18:00') at time zone 'America/Mexico_City', (((now() at time zone 'America/Mexico_City')::date + 9) + time '20:00') at time zone 'America/Mexico_City', false, 'Evento de ejemplo para mostrar cómo se verá una reunión de grupo en el calendario.', null, null, true),
  ('Conferencia para familias', 'conferencia', (((now() at time zone 'America/Mexico_City')::date + 15) + time '17:00') at time zone 'America/Mexico_City', (((now() at time zone 'America/Mexico_City')::date + 15) + time '19:30') at time zone 'America/Mexico_City', false, 'Evento de ejemplo. Una conferencia puede incluir un enlace de transmisión o de registro.', null, null, true),
  ('Campaña de evangelismo', 'campana', (((now() at time zone 'America/Mexico_City')::date + 22) + time '18:30') at time zone 'America/Mexico_City', (((now() at time zone 'America/Mexico_City')::date + 22) + time '21:00') at time zone 'America/Mexico_City', false, 'Evento de ejemplo. Las campañas de varios días se pueden registrar con fecha de inicio y de fin.', null, null, true),
  ('Convivencia de la congregación', 'especial', (((now() at time zone 'America/Mexico_City')::date + 29) + time '11:00') at time zone 'America/Mexico_City', (((now() at time zone 'America/Mexico_City')::date + 29) + time '15:00') at time zone 'America/Mexico_City', false, 'Evento de ejemplo para actividades especiales: aniversarios, comidas, bautismos o retiros.', null, null, true);

insert into public.predicaciones (titulo, pasaje, serie, fecha, descripcion, autor_id, es_ejemplo) values
  ('Hasta que todos lleguemos', 'Efesios 4:11-16', 'Unidos en fe', (now() at time zone 'America/Mexico_City')::date - 5, 'Predicación de ejemplo. Aquí irá un resumen del mensaje, sus puntos principales y las lecturas que lo acompañan.', null, true),
  ('Habitar juntos en unidad', 'Salmo 133', 'Unidos en fe', (now() at time zone 'America/Mexico_City')::date - 12, 'Predicación de ejemplo sobre el salmo de la unidad entre hermanos.', null, true),
  ('La oración que sostiene', 'Santiago 5:13-18', 'Vida de oración', (now() at time zone 'America/Mexico_City')::date - 19, 'Predicación de ejemplo sobre orar unos por otros.', null, true),
  ('Un día para descansar en Él', 'Isaías 58:13-14', null, (now() at time zone 'America/Mexico_City')::date - 26, 'Predicación de ejemplo sobre el deleite del séptimo día.', null, true),
  ('Lámpara a mis pies', 'Salmo 119:105', 'La Palabra', (now() at time zone 'America/Mexico_City')::date - 33, 'Predicación de ejemplo sobre la lectura diaria de la Escritura.', null, true);

insert into public.anuncios (titulo, importante, contenido, autor_id, es_ejemplo) values
  ('Bienvenidos a Mi Iglesia', true, 'Este es un aviso de ejemplo. Aquí la congregación recibirá los comunicados de sus líderes: cambios de horario, necesidades y buenas noticias.', null, true),
  ('Completa tu perfil', false, 'Aviso de ejemplo. Agrega tu teléfono en la sección Perfil para que los administradores puedan contactarte.', null, true);

insert into public.documentos (titulo, categoria, grupo, publico, descripcion, contenido, enlace, autor_id, es_ejemplo) values
  ('Creciendo en Cristo: Efesios 4:1-16', 'estudio', 'general', true, 'Guía de estudio en cuatro partes con preguntas para responder a solas o en familia.', 'Lee Efesios 4:1-16 completo antes de empezar. Si estudias en familia, túrnense para leer en voz alta.

## Un llamado que se camina (versículos 1 al 3)

Pablo escribe desde la prisión y pide andar "con toda humildad y mansedumbre, con paciencia soportando los unos a los otros en amor". La unidad no se presenta como algo que fabricamos, sino como algo que el Espíritu da y nosotros guardamos.

- ¿Cuál de esas actitudes te cuesta más en tu casa? ¿Y en la congregación?
- ¿Qué diferencia hay entre crear la unidad y guardarla?

## Siete veces "uno" (versículos 4 al 6)

Un cuerpo, un Espíritu, una esperanza, un Señor, una fe, un bautismo, un Dios y Padre de todos. Marca cada "uno" en tu Biblia.

- ¿Cuál de estos te recuerda con más fuerza lo que tienes en común con tus hermanos?

## Dones para edificar (versículos 7 al 13)

Los dones no son para distinguir a quien los recibe, sino "para edificación del cuerpo de Cristo; hasta que todos lleguemos a la unidad de la fe".

- Escribe un don que hayas visto en otra persona de la iglesia y díselo esta semana.

## La verdad en amor (versículos 14 al 16)

"Siguiendo la verdad en amor, crezcamos en todas cosas en aquel que es la cabeza, a saber, Cristo."

- ¿Qué pasa cuando hay verdad sin amor? ¿Y amor sin verdad?
- Termina orando por una persona concreta con la que necesitas crecer en unidad.', null, null, true),
  ('Los hermanos juntos en uno', 'reflexion', 'general', true, 'Una lectura breve del Salmo 133 para comenzar el día.', '"¡Mirad cuán bueno y cuán delicioso es habitar los hermanos igualmente en uno!" (Salmo 133:1)

David no dice que la unidad sea solamente correcta. Dice que es buena y también deliciosa. Hay deberes que cumplimos por obligación, y hay cosas buenas que además se disfrutan. La comunión entre hermanos es de las segundas.

El salmo la compara con el aceite que desciende y con el rocío del Hermón que baja sobre los montes de Sion. En las dos imágenes la bendición viene de arriba. Nadie produce rocío: amanece y ya está ahí.

Hoy, antes de pedir algo, agradece por nombre a tres personas de tu congregación.', null, null, true),
  ('Orar unos por otros: guía para grupos', 'grupo', 'jovenes', false, 'Una reunión de cuarenta minutos sobre Santiago 5:16, lista para dirigir.', 'Esta guía es para quien dirige un grupo pequeño. Está pensada para cuarenta minutos.

## Para empezar (5 minutos)

Pregunta: ¿recuerdas una ocasión en que supiste que alguien estaba orando por ti?

## Lectura (10 minutos)

Lean Santiago 5:13-18. Después lean de nuevo el versículo 16: "Confesaos vuestras faltas unos a otros, y rogad los unos por los otros, para que seáis sanos; la oración del justo, obrando eficazmente, puede mucho."

## Conversación (15 minutos)

- ¿Qué hace difícil contarle a otro lo que necesitamos?
- ¿Cómo podemos cuidar lo que se comparte en este grupo?

## Oración (10 minutos)

En parejas, cada uno comparte una sola petición y el otro ora por ella en voz alta. Recuerden: lo que se comparte aquí se queda aquí.', null, null, true),
  ('La Biblia en línea (YouVersion)', 'recurso', 'general', true, 'Lee y escucha la Biblia en español en varias versiones. Sitio externo, sugerido como ejemplo.', null, 'https://www.bible.com/es', null, true),
  ('BibleProject en español', 'recurso', 'adolescentes', true, 'Videos animados que explican libros y temas de la Biblia. Sitio externo, sugerido como ejemplo.', null, 'https://bibleproject.com/espanol/', null, true),
  ('Buscador de pasajes (Bible Gateway)', 'recurso', 'general', true, 'Busca palabras y compara versiones de un mismo pasaje. Sitio externo, sugerido como ejemplo.', null, 'https://www.biblegateway.com/?language=es', null, true);

insert into public.testimonios (titulo, autor_nombre, contenido, estado, usuario_id, es_ejemplo) values
  ('Así se verá un testimonio', 'Testimonio de ejemplo', 'Este texto es un ejemplo, no el testimonio de una persona real. Cuando un hermano envíe el suyo y un editor lo apruebe, aparecerá aquí para animar a la congregación.', 'aprobado', null, true);
