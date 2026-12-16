# Metodología de datos

## Objetivo y alcance

Openings indexa vacantes abiertas que las comunidades seleccionadas publican en issues públicas de GitHub. El resumen puede incluir puesto, empresa, ubicación, modalidad y tecnologías. El índice excluye el texto original, la remuneración y los datos personales de contacto.

## Fuentes elegibles

La fuente debe ser un repositorio público cuyas issues se usen intencionadamente para publicar empleo. Cada fuente se revisa antes de entrar al catálogo. Si usa etiquetas de empleo, solo se recopilan las configuradas; un tablón dedicado puede recopilarse sin etiquetas. La inclusión no implica recomendación.

## Frecuencia de sincronización y estado de la issue

El sistema consulta las fuentes cada tres horas. Las vacantes cerradas, no disponibles o suspendidas salen del índice tras la verificación. Las issues que llevan más de 90 días sin cambios se ocultan. Los fallos y límites de GitHub pueden retrasar la actualización. `/status` muestra la última sincronización correcta, los totales, la actividad reciente y el historial de 30 días.

## Geografía

La geografía de la fuente y la de la vacante son distintas. El país de la comunidad no demuestra dónde está el empleo. País, ciudad, región, modalidad y restricciones remotas proceden de campos explícitos o de inferencias cuidadosas. Sin evidencia suficiente quedan desconocidos. “Remoto” no significa automáticamente mundial.

## Taxonomía

Las etiquetas se generan a partir de un vocabulario controlado de áreas, tecnologías, experiencia, contratos, modalidades e idiomas. El índice excluye las etiquetas de texto libre y las notas de moderación.

## Agrupación de duplicados

Solo se agrupan publicaciones con evidencia fuerte, como la misma URL específica de candidatura o señales normalizadas estables. Páginas corporativas genéricas, índices de empleo, artículos y documentación no bastan. Se muestra una vacante canónica con todas sus fuentes. Las heurísticas aún pueden omitir o agrupar mal casos límite.

## Actualidad

La edad parte de la publicación original al generar el snapshot. Hasta 30 días es `fresh`, de 31 a 90 es `aging` y después es `stale`. Los filtros de 7, 30 y 90 días usan la misma fecha. Una publicación reciente no garantiza que siga abierta.

## Procedencia de los campos

Para la ubicación, la experiencia y la modalidad, `declared` indica un dato explícito en la fuente, `inferred` indica una deducción basada en la información disponible y `unknown` indica que faltan datos.

## Enlaces de candidatura

Openings puede comprobar el destino de un enlace de candidatura y seguir enlaces acortados antes de publicar. Un resultado dudoso puede suspender la vacante. Que el enlace funcione no garantiza que la empresa siga aceptando candidaturas.

## Correcciones y soporte

Para solicitar una [corrección o retirada](https://openings.dev/copyright/), envía la URL o el ID de la vacante a [support@openings.dev](mailto:support@openings.dev). Evita publicar datos personales o la descripción original en issues públicas.

## Privacidad y observabilidad

Sentry recibe fallos técnicos saneados, sin datos personales predeterminados, replay, cabeceras brutas ni mensajes brutos del pipeline. Mixpanel carga solo tras consentimiento explícito y recibe una lista limitada de eventos. No recopilamos autocaptura, grabación de sesión, búsqueda en bruto, correos, URLs completas ni perfiles publicitarios. Preferencias y favoritos permanecen en el almacenamiento local.

## Limitaciones y autoridad

Consulta la issue original de GitHub para verificar los detalles y el proceso de candidatura. El índice puede contener errores o estar desactualizado. Openings no verifica las empresas ni garantiza el resultado de las candidaturas.
