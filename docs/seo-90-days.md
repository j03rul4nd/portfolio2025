# Joel Benítez Donari · Seguimiento de búsqueda y contacto

El día 0 empieza cuando se publique la revisión en `joelbenitez.dev`. La revisión local cubre el HTML y los recursos de la rama. Las métricas de búsqueda, visitas y contactos quedan pendientes de medición. El objetivo es descubrir qué preguntas llevan a un responsable técnico hasta un caso, una demostración o una conversación con Joel.

## Consultas de descubrimiento

La intención de contratación encabeza la portada. El H1 y el inicio de title coinciden en cada idioma. El nombre figura en cabecera, al final del título y en la entidad Person. Google dispone de varias señales para componer los [enlaces de título](https://developers.google.com/search/docs/appearance/title-link?hl=es). Es una hipótesis de captación, sin datos de volumen ni previsión de posición.

| Necesidad | Hipótesis de búsqueda | Destino |
| --- | --- | --- |
| Incorporar a un ingeniero | Ingeniero de gemelos digitales y BIM · Digital Twin & BIM Software Engineer | Portada y perfil |
| Evaluar proyectos | IoT industrial, BIM y GIS · industrial digital twin projects | Proyectos, Ingreen y GISize |
| Resolver una revisión | Propiedades IFC, GlobalId, revisión de archivo en CDE | Guía de inspección IFC |
| Evaluar responsabilidad de producto | Desarrollo de visor BIM, validación IFC | IFC Viewer Online e incidencia 1087 |

El [contexto de CDE en la guía BIM de Extremadura](https://www.juntaex.es/documents/77055/621269/Publicacion-Guia_BIM.pdf/db44dd08-6d36-339c-6d81-d04297ab1df9?t=1649061028489) sirve para distinguir la gestión de información del acto puntual de inspeccionar un archivo. Evitar atribuir a Joel la implantación de un CDE. Medir aparte las consultas informativas amplias, como «innovación», y las de contratación.

## Preparar el histórico

1. Abrir [Search Console](https://search.google.com/search-console/) con una cuenta autorizada. Si la propiedad ya existe, solicitar acceso al propietario y conservar la configuración actual.
2. Si falta, elegir **Añadir propiedad → Dominio**, escribir `joelbenitez.dev` sin protocolo ni barra y pulsar **Continuar**. Con permiso para administrar DNS, elegir la verificación manual, copiar el valor TXT de Google y añadir un registro nuevo en la raíz (`@` o nombre vacío según el proveedor). Conservar los demás registros. Si el proveedor requiere CNAME, usar el nombre y el destino indicados por Google. Volver a **Verificar** tras la propagación y conservar el registro. [Alta de la propiedad](https://support.google.com/webmasters/answer/34592?hl=es) y [verificación DNS](https://support.google.com/webmasters/answer/9008080?hl=es).
3. En **Rendimiento → Resultados de búsqueda**, elegir Web y exportar los últimos 90 días completos disponibles. Activar clics, impresiones, CTR y posición. Guardar la fecha de corte y los filtros con cada exportación. Comparar los 28 días completos más recientes con los 28 anteriores. Conservar los datos originales fuera del repositorio público. [Informe de rendimiento](https://support.google.com/webmasters/answer/7576553?hl=es).
4. Filtrar por página y revisar consultas, dispositivos y países. Etiquetar el idioma de la **página** según el prefijo `/es/` o la raíz inglesa. Clasificar manualmente el idioma de la consulta cuando se pueda inferir. Dejar las consultas ambiguas sin clasificar. Separar búsquedas de nombre (Joel Benítez y variantes), producto (IFC Viewer Online) y problemas técnicos sin marca. Aplicar las categorías en ese orden para evitar contar una consulta dos veces.

## Día 0 · Comprobar la publicación

Comprobar por HTTPS que las páginas siguientes devuelvan 200 directamente y la ruta inventada `/comprobacion-404-joel/` devuelva 404. Revisar la respuesta sin sesión iniciada, la versión móvil y los enlaces entre idiomas. Cada página debe indicar su propia canónica y enlazar las dos versiones mediante `hreflang`, con `x-default` hacia el inglés. [Versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=es).

| Prioridad | Inglés | Español | Qué tiene que encontrarse |
| --- | --- | --- | --- |
| Identidad | [Inicio](https://joelbenitez.dev/) | [Inicio ES](https://joelbenitez.dev/es/) | Especialidad, Ingreen y demostración |
| Producto independiente | [IFC](https://joelbenitez.dev/projects/ifc-viewer-online/) | [IFC ES](https://joelbenitez.dev/es/projects/ifc-viewer-online/) | Decisión de producto y acceso al visor |
| Experiencia | [Ingreen](https://joelbenitez.dev/projects/ingreen/) | [Ingreen ES](https://joelbenitez.dev/es/projects/ingreen/) | Trabajo de I+D y ejemplo ilustrativo |
| Simulación | [AGV](https://joelbenitez.dev/projects/agv-digital-twin/) | [AGV ES](https://joelbenitez.dev/es/projects/agv-digital-twin/) | Misión y estado de un vehículo |
| Guía BIM | [Propiedades IFC](https://joelbenitez.dev/blog/inspect-ifc/) | [Propiedades IFC ES](https://joelbenitez.dev/es/blog/inspect-ifc/) | Identificar un elemento e interpretar una propiedad |
| Guía industrial | [MQTT y Three.js](https://joelbenitez.dev/blog/mqtt-threejs/) | [MQTT y Three.js ES](https://joelbenitez.dev/es/blog/mqtt-threejs/) | Vincular una señal a un activo y gestionar lecturas antiguas |

1. Abrir [robots.txt](https://joelbenitez.dev/robots.txt), el [índice de sitemaps](https://joelbenitez.dev/sitemap-index.xml) y cada XML hijo. Confirmar que todas las URL de la tabla estén incluidas una vez y que se excluyan errores y redirecciones.
2. En **Indexación → Sitemaps**, revisar el último estado del índice. Si falta, pegar `https://joelbenitez.dev/sitemap-index.xml` en **Añadir un sitemap** y pulsar **Enviar**. Registrar la última lectura, los errores y el número de URL descubiertas. [Gestión de sitemaps](https://support.google.com/webmasters/answer/7451001?hl=es).
3. Pegar cada URL completa de la tabla en **Inspección de URLs**. Guardar el estado de indexación, el último rastreo, la canónica declarada y la elegida por Google si está disponible. Usar **Probar URL publicada** y revisar HTML, recursos y captura renderizada. Para una URL nueva o corregida que pase la prueba, solicitar indexación una vez. Volver a consultar la versión indexada más adelante para saber qué canónica eligió Google. [Inspección de URLs](https://support.google.com/webmasters/answer/9012289?hl=es).
4. Validar el marcado de una biografía, un caso y una guía en el [validador de Schema.org](https://validator.schema.org/) y revisar los tipos compatibles en la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results). Contrastar el autor y los enlaces con lo que ve un visitante.

## Registro semanal

Copiar estas dos tablas a un documento privado. Crear una fila por combinación, anotar fechas completas y mantener las celdas vacías cuando falte una fuente. Usar cero solo si se midió. Registrar también las fechas de cambios editoriales, técnicos y de analítica.

| Semana | URL | Idioma | Consulta | Grupo | País | Dispositivo | Impresiones | Clics | CTR | Posición media |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | |

El CTR agregado se calcula dividiendo la suma de clics por la suma de impresiones cuando haya impresiones. Tomar la posición del informe con los mismos filtros. Algunas consultas se omiten por privacidad, por lo que la suma de filas puede diferir del total. [Filtros y límites de Search Console](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive?hl=es).

| Semana | Ruta | Idioma | Proyecto | Sesiones orgánicas | Aperturas de proyecto | Salidas a IFC | Clics de correo | Clics de LinkedIn | Conversaciones confirmadas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | |

Si hay un proveedor de analítica autorizado, conectar los eventos `project_open`, `ifc_outbound_click`, `contact_email_click` y `linkedin_click` tras aplicar el consentimiento. Enviar únicamente ruta sin parámetros, idioma y proyecto. Comprobar una activación por clic con ratón y teclado. Sin proveedor o sin permiso, dejar vacías las métricas correspondientes. Un clic de correo indica intención. Contar una conversación solo cuando haya llegado un mensaje real y conservar únicamente el total. La consulta individual de Google queda separada de las acciones de cada visitante.

## Decisiones a los 30, 60 y 90 días

| Momento | Señal observada | Acción y siguiente comprobación |
| --- | --- | --- |
| Día 30 | Falta una URL prioritaria en el índice | Abrir [Indexación de páginas](https://support.google.com/webmasters/answer/7440203?hl=es), filtrar por sitemap e inspeccionar la URL. Corregir bloqueos, estado HTTP, duplicados, canónica o enlaces de entrada según el motivo. Anotar cuándo se valida la corrección. |
| Día 30 | Hay clics de Google sin sesiones medidas | Revisar proveedor, permisos, filtros de tráfico, zonas horarias, redirecciones y carga de scripts. Comparar periodos completos. Mantener separadas ambas fuentes. |
| Día 60 | Página indexada con pocas impresiones | Revisar si responde a consultas existentes en su idioma y si está enlazada desde casos relacionados. Priorizar una pregunta precisa y una demostración reproducible. |
| Día 60 | Impresiones sin clics | Comparar por consulta, posición, dispositivo y país. Si hay visibilidad suficiente, ajustar el título y la descripción para explicar la tarea resuelta. Registrar una hipótesis por cambio y revisar al cabo de 28 días. |
| Día 90 | Lecturas sin paso al caso o contacto | Probar el recorrido de guía a caso y de caso a producto o contacto desde el móvil. Revisar la claridad de la llamada a la acción y su medición. |
| Día 90 | Una pregunta técnica aparece en varias semanas | Añadir al caso una respuesta o un ejemplo propio, o crear una guía si la intención es distinta. Mantener la búsqueda de uso del visor en el dominio del producto. Comparar con el histórico disponible sin atribuir causalidad a un único cambio. |

En cada revisión, separar móvil de escritorio. Si hay muestra de campo, comprobar en el percentil 75 los objetivos de LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1. Anotar si los datos corresponden a una URL o al origen completo. Conservar aparte las mediciones de laboratorio con su dispositivo y condiciones. [Core Web Vitals](https://web.dev/articles/vitals?hl=es).

Tras comprobar las URL publicadas, valorar enlaces editoriales desde el perfil de GitHub al proyecto más representativo, desde Destacados de LinkedIn al caso de AGV y desde los créditos de IFC Viewer Online a la historia de producto si encaja con la política editorial. Cada enlace debe ayudar al lector a entender la autoría o reproducir una tarea.
