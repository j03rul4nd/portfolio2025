# Claude Code · Implementación del portfolio

Lee [el índice de la PR](README.md) y todos los documentos enlazados. Al ejecutar el rediseño, trabaja en Astro con el gestor y los patrones del repositorio. Implementa y comprueba la solución. Respeta las modificaciones locales. No despliegues ni modifiques servicios externos.

## Mapa de páginas y promesas

| Ruta o caso | H1 en inglés | Promesa y siguiente paso |
| --- | --- | --- |
| / | Digital Twin & Industrial Software Engineer | Mostrar la capacidad de resolver un problema industrial. Abrir la demo de almacén |
| /projects/ | Selected work in digital twins, BIM and industrial IoT | Elegir un problema y ver la contribución individual |
| AGV | Where is the warehouse queue forming? | Seguir un vehículo hasta el muelle. Probar la simulación |
| Ingreen | Connecting industrial data to 3D scenes at Ingreen | Entender el trabajo de I+D. Abrir el ejemplo de datos |
| IFC | Building IFC Viewer Online | Tomar una decisión de diseño. Inspeccionar el archivo |
| GISize BIM | Navigating large BIM models in the browser | Comprender el coste de representar geometría y seleccionar una pieza |
| GISize Maps | Mapping live industrial data with GISize Maps | Localizar el activo que cambió. Ver la referencia técnica |
| Scheduler | Scheduling industrial tasks with GISize | Explicar una dependencia real |
| ZentoCore | From industrial signals to dashboards with ZentoCore | Seguir una lectura desde su origen |
| About | From industrial automation to digital twins | Entender la evolución y abrir un caso de colaboración |
| Writing | Engineering notes on BIM, 3D and industrial IoT | Elegir una tarea y reproducirla |
| Contact | Get in touch with Joel Benítez Donari | Iniciar una conversación sin formularios innecesarios |

En español usa “Ingeniero de software especializado en gemelos digitales y software industrial” o la forma más breve “Ingeniero de software industrial y gemelos digitales”. Mantén una sola variante por página. Conserva rutas existentes cuando funcionen. Usa nombres nuevos solo para casos nuevos.

## Contenido audiovisual

Para la portada usa el guion de almacén de [narrativa](02-narrativa.md). Para IFC empieza con la pregunta sobre el elemento, muestra el archivo y la selección antes del segundo 25, el identificador antes del 38 y explica la decisión de diseño antes del cierre a los 55 segundos. Para Ingreen muestra dos activos, una lectura y la asociación correcta mediante un identificador en 40 segundos. Rotula la naturaleza ilustrativa de la escena. El lector controla la reproducción. Aporta subtítulos y transcripción si hay locución. Si faltan vídeos, implementa secuencias de tres figuras accesibles sin controles ficticios.

## 1. Qué debe conseguir la web

Soy Joel Benítez Donari. Quiero que un responsable técnico que llega desde Google entienda en cinco segundos qué construyo, dónde trabajo y qué proyecto puede examinar. Un ingeniero que llega a un artículo debe poder resolver su duda sin pasar por la portada y descubrir después quién lo escribió. El objetivo es que me encuentren por mi nombre y por problemas concretos de gemelos digitales, BIM, GIS e IoT industrial. Las conversiones importantes son contacto profesional y visitas cualificadas a IFC Viewer Online.

Trabajo en Ingreen desde febrero de 2026 en I+D de gemelos digitales. Mi perfil combina automatización industrial, desarrollo full stack, datos geoespaciales y visualización 3D web. También desarrollo IFC Viewer Online como producto propio. Mantén separadas la autoría personal y las contribuciones de equipo. No me atribuyas cargos, clientes, contratos, propiedad intelectual de terceros, disponibilidad freelance ni resultados sin confirmar.

## 2. Punto de partida que debes contrastar con el checkout

- En src/pages/index.astro, después de herosection.astro aparece saas-authority-section.astro con EnhancedInvoicePreview y un enlace a RapidInvoice. RapidInvoice ya no está desplegado. Retira la promoción, demo activa, precios, enlaces externos, llamadas a probarlo y afirmaciones comerciales de todo el sitio. Si merece conservarse, deja una ficha histórica breve en el archivo con “Archived · No longer hosted”, en pasado. No reactives el servicio.
- En la portada se solapan aboutsection_bio, Impact, selectedProjects, HowIdriveImpact, TechStack y aboutme. Consolida contenidos. Revisa también projectgrid.astro, heroProject, componentes de impact, layouts, MDX, blog, navegación móvil, pie y páginas internas. Busca fechas, edad, años de experiencia, referencias a empleadores actuales, copyright, enlaces rotos, textos del starter de Astro y datos contradictorios.
- En src/consts.ts el título y descripción son genéricos. Inicio, projects, impact y contact pasan las mismas constantes a BaseHead.astro. Ya existe configuración de sitemap en astro.config.mjs, canonical en BaseHead y public/robots.txt. Verifica qué genera el build antes de tocarlo.
- Hay Spline en el hero, imágenes genéricas de Unsplash en varios proyectos, Chart.js y MapLibre globales y precargas de Atkinson junto a Inter. Comprueba qué se utiliza y mide el coste. En contacto hay un Calendly fijado a julio de 2025 y una promesa de respuesta en dos horas. Elimina la promesa y el parámetro de mes. Conserva la agenda únicamente si funciona.
- Guarda inventario de rutas, capturas y mediciones iniciales antes de editar. No presupongas que master, producción y la copia local coinciden.

## 3. Guion de la portada

Mantén el inglés natural como idioma principal de las URL existentes. Crea una versión española cuidada de las páginas clave conforme al apartado de SEO. Escribe en primera persona, con verbos concretos. Quita eslóganes, comparaciones con otros desarrolladores, promesas de MVP en un día y cifras sin fuente como concurrencia, disponibilidad, seguidores o porcentajes de ahorro. Si no hay métricas, demuestra una capacidad con una interacción reproducible.

1. Cabecera compacta con nombre, Work, Writing, About, Contact y cambio de idioma cuando exista traducción. En el primer pantallazo deben convivir nombre, especialidad, Ingreen, una prueba visual y una acción clara. Usa la primera pantalla de [la dirección editorial](02-narrativa.md).
2. Abre con el caso AGV de la dirección editorial y su demo rotulada. Después presenta IFC Viewer Online. Plantea una tarea real. “You’ve received an IFC file. How do you check what’s inside a single wall?” Muestra una secuencia verificable con el mismo modelo de ejemplo, desde el edificio hasta un elemento y sus propiedades. Si el producto disponible funciona de otra manera, adapta el relato a lo observado. Incluye acceso directo al caso y, si se verifica, al producto.
3. Ingreen responde a la pregunta “What does a machine reading look like in a digital twin?” Explica el recorrido desde una señal hasta un activo situado en una escena. Dibuja un ejemplo conceptual con datos sintéticos. Separa explícitamente ese ejemplo de la implementación privada. Resume mi contribución en integración de datos, APIs geoespaciales y escenas web. Sin diagramas internos, nombres de clientes, capturas privadas ni datos operativos.
4. Selecciona dos trabajos previos complementarios. GISize Maps muestra contexto geográfico y GISize BIM muestra navegación de modelos grandes. Para ambos identifica mi rol, la restricción y una decisión técnica que pueda defender. Enlaza al índice para el resto.
5. Cierra con dos notas técnicas, una trayectoria breve y un contacto directo. Usa una transición que conecte mi formación en automatización con las interfaces que desarrollo hoy. Evita repetir el hero o llenar una pantalla de logos.

## 4. Cada ruta tiene una función

- /projects/ será el índice único de productos, trabajo profesional y experimentos. Ordena por relevancia. Distingue estados y autoría con texto discreto. Conserva GISize Scheduler & Sequencer, ZentoCore, SRTM Terrain Viewer, PBR Viewer y QR Generator según evidencia. PlantFlow puede aparecer como prototipo de lavandería con datos simulados si hay material publicable. No lo presentes como implantación industrial o ahorro realizado.
- Crea /projects/ifc-viewer-online/ y un caso o página de experiencia sobre Ingreen. En IFC verifica https://www.ifcvieweronline.eu/ y solo si ya tienes acceso autorizado consulta su documentación o copia local en lectura. Confirma inspección, validación, reglas y exportación IFC/GLB antes de enumerarlas. Evita cifras de ventas, usuarios, precios, lanzamiento o pagos sin prueba. Si no puedes comprobar la URL, conserva el caso interno y documenta el enlace pendiente.
- En /CasesStudy/gisizebim/ revisa secciones repetidas, especialmente Project Details y las referencias a infraestructura. Explica con imágenes qué cambia al ocultar geometría fuera de vista o seleccionar un elemento del árbol, según material verificable. En GISize Maps muestra cómo localizar un activo y leer su estado. En Scheduler explica una dependencia entre tareas. En ZentoCore sigue el recorrido de una lectura hasta su visualización.
- Cada caso abre con un resultado visible y una frase sobre quién lo usa. Sigue con problema, mi responsabilidad frente a la del equipo, una decisión con su coste o alternativa, evidencia, limitación y aprendizaje. Termina con un enlace contextual a otro caso o guía y contacto. Adapta extensión y orden al material. Ninguna página debe depender de haber leído la anterior.
- /about/ debe contar mi evolución desde automatización y robótica hasta Zentinel MDZ, Becolve Digital e Ingreen. Verifica fechas previas, corrige tiempos verbales y sustituye el layout de artículo si genera fechas o metadatos impropios. /impact/ debe explicar una decisión de ingeniería con ejemplos concretos o integrarse en /projects/ con redirección real si duplica el índice. /contact/ debe permitir escribir en un clic y ofrecer LinkedIn y GitHub verificados.
- Centraliza datos compartidos, estados, fechas, medios y enlaces en colecciones Astro o módulos tipados según el repo. Evita copias manuales divergentes. No migres el framework ni actualices dependencias mayores por inercia.

## 5. Dirección visual y control de lectura

Conserva el fondo grafito y la precisión tipográfica del sitio. Busca la claridad de una publicación de ingeniería con imágenes grandes, márgenes generosos, líneas finas, texto blanco cálido y un acento reservado a la selección de elementos y enlaces. El protagonista visual será un objeto reconocible del trabajo de Joel. Elimina el degradado del nombre si compite con él.

- Escritorio con texto a la izquierda y una vista axonométrica amplia a la derecha. Un elemento resaltado enlaza visualmente con un detalle legible. En móvil prioriza titular, contexto breve, acción e imagen recortada para ese ancho. Evita encerrar todo en tarjetas iguales.
- En el caso IFC usa tres pasos seleccionables con botones accesibles, una figura que conserve la cámara y pies que expliquen qué mirar. En escritorio se puede fijar la figura mientras cambia el texto si mejora la comprensión. En móvil usa flujo vertical natural. Sin secuestrar el scroll, carrusel automático ni gestos obligatorios. Todo lo esencial se lee sin JS y sin WebGL.
- Usa capturas propias con modelos de demostración autorizados, recortes y anotaciones. Si faltan recursos, crea SVG originales precisos y adaptables en el repo, rotulados “Illustrative example” cuando corresponda. Para el terreno usa curvas de nivel o malla, para PBR una comparación del mismo objeto con distinta rugosidad. No simules capturas de producción, métricas en directo ni clientes. Entrega recursos finales, sin huecos ni lorem ipsum.
- Mantén dimensiones reservadas, imágenes responsive AVIF/WebP y texto alternativo descriptivo. Prioriza el recurso LCP, difiere lo secundario y carga gráficos o 3D solo donde aporten valor. Respeta reducción de movimiento, contraste, foco, teclado y zoom.

## 6. SEO orgánico y búsquedas naturales

No afirmes que existe una penalización ni que ninguna URL está indexada. No inventes volúmenes o posiciones. Si hay acceso autorizado de lectura a Search Console, consulta los últimos 90 días por URL, consulta, idioma aproximado, país y dispositivo. Compara los últimos 28 días con los 28 anteriores. Separa búsquedas de nombre, producto y temas sin marca. Si falta acceso, avanza con lo técnico y entrega instrucciones para validar lo pendiente.

### Mapa inicial de intención y contenido

| Destino | Búsqueda orientativa | Respuesta y enlace siguiente |
| --- | --- | --- |
| / y /es/ | Joel Benítez Donari, digital twin software engineer, ingeniero de gemelos digitales | Identidad, Ingreen, trabajo visible y contacto |
| /about/ | Joel Benitez Ingreen, experiencia en IoT industrial | Trayectoria atribuida y casos |
| /projects/ | industrial IoT and 3D web projects | Índice curado y acceso directo por especialidad |
| Caso IFC | how I built a browser-based IFC viewer | Decisiones de producto y enlace al visor |
| Caso GISize BIM | large BIM model rendering in Three.js | Restricciones, navegación y visibilidad |
| Guía BIM | how to inspect IFC properties in a browser | Recorrido ilustrado y caso IFC |
| Guía industrial | cómo conectar datos MQTT a un modelo 3D con Three.js | Ejemplo reproducible y caso de gemelos digitales |

Son hipótesis. Contrasta con consultas reales si están disponibles. El dominio del producto tiene prioridad para la intención de usar un visor IFC. El portfolio cubre autoría, arquitectura, experiencia y tutoriales. No dupliques la landing comercial ni apuntes el canonical del caso al SaaS.

Implementa ahora dos guías útiles en el blog o sección editorial existente. Incluye índice enlazado desde la portada. Para la primera utiliza un modelo público con licencia compatible o un ejemplo propio, identifica un elemento, interpreta una propiedad y explica qué hacer si falta. Si no puedes verificar el visor, explica la estructura IFC con un ejemplo comprobable sin atribuir pasos a la aplicación. Para la segunda crea un pequeño ejemplo local con un mensaje MQTT simulado, identificador de activo, actualización de un objeto Three.js y manejo de lecturas obsoletas. Prueba el código y distingue simulación de conexión real. Añade figura, autor, fecha real, límites y enlaces a documentación primaria. No publiques artículos vacíos, genéricos o en serie.

### Implementación obligatoria

- Genera HTML estático legible, un H1 claro por página, jerarquía coherente, enlaces HTML descriptivos y breadcrumbs en páginas profundas. Cada página indexable tendrá título y descripción propios en su idioma. Ejemplo de inicio “Joel Benítez Donari | Digital Twin & Industrial Software Engineer”. Ejemplo del caso “Building IFC Viewer Online | Joel Benítez Donari”. Evita repetir palabras clave y elimina metadatos redundantes. No incluyas coordenadas personales.
- Conserva las URL públicas que funcionan, incluidas las mayúsculas de /CasesStudy/. Si cambias rutas, implementa redirecciones permanentes 301 o 308 compatibles con el hosting comprobado, sin cadenas. Si no puedes garantizarlo, conserva la URL. Unifica HTTPS, host y barra final en enlaces, canonical absoluto, OG y sitemap. Prueba 404 real, robots.txt, sitemap-index.xml y sus XML hijos. Excluye borradores, duplicados, errores y redirecciones. No fabriques lastmod.
- Mantén inglés en la raíz y crea /es/ con versiones naturales de inicio, proyectos, IFC, experiencia Ingreen, sobre mí y contacto. Localiza navegación, pies y metadatos. Usa lang, canonical propio y hreflang en/es recíproco y x-default hacia la versión predeterminada en pares reales. Indica el idioma de enlaces sin traducción. Sin redirección forzosa por navegador ni páginas clonadas por ciudad.
- Añade JSON-LD coherente con contenido visible. Person con @id estable, nombre, URL, perfiles oficiales comprobados y worksFor. ProfilePage en la biografía, WebSite en portada, BreadcrumbList en rutas profundas y TechArticle en guías cuando proceda. Usa el mismo identificador de autor. Incluye Open Graph y Twitter por página con imagen local pertinente. Valida el marcado. No prometas resultados enriquecidos.
- Enlaza cada guía a su caso y cada caso a una guía o trabajo relacionado. Todas las páginas importantes a un máximo de tres clics de inicio. Propón en el informe enlaces editoriales auténticos desde mi perfil GitHub, LinkedIn y créditos del producto si encaja. No modifiques esas cuentas ni compres enlaces.

## 7. Verificación y entrega

1. Detecta gestor por lockfile, ejecuta el build de producción y sirve el resultado. Comprueba las rutas existentes y nuevas, menús, contactos, imágenes, selector de idioma y navegación atrás. Prueba anchos 375, 768 y 1440 px, teclado y movimiento reducido. Revisa capturas y corrige problemas antes de entregar.
2. Deja un script reutilizable que recorra el HTML generado y detecte enlaces internos rotos, títulos y descripciones ausentes o repetidos, canonical incorrecto, H1, alternates incoherentes, JSON-LD inválido, páginas huérfanas y cualquier enlace activo a RapidInvoice. Ejecuta el script y documenta excepciones.
3. Compara rendimiento móvil antes y después en inicio y caso destacado, si hay herramientas disponibles. Objetivos de campo LCP ≤ 2,5 s, CLS ≤ 0,1 e INP ≤ 200 ms en percentil 75. Separa mediciones de laboratorio, datos de campo y objetivos. No inventes resultados a falta de tráfico.
4. Revisa la analítica existente y evita duplicarla. Prepara eventos contact_email_click, linkedin_click, project_open e ifc_outbound_click con ruta, idioma y proyecto, sin datos personales. Respeta el consentimiento existente. Sin proveedor configurado, deja la integración desactivada y explica cómo habilitarla. Un clic de email no demuestra que se haya enviado un mensaje.
5. Entrega docs/seo-baseline.md y docs/seo-90-days.md. Incluye mapa URL → intención → título → enlaces, cambios, elementos pendientes de verificar y pasos exactos para verificar la propiedad de dominio de Search Console, enviar el sitemap e inspeccionar inicio, IFC, Ingreen y guías tras el despliegue. Distingue problemas de indexación, pocas impresiones, impresiones sin clics y clics sin sesiones medidas. Registra por semana impresiones, clics, CTR, posición por consulta y conversiones disponibles. A los 30 días revisa cobertura, a los 60 ajusta títulos y contenido según consultas, a los 90 amplía temas con evidencia. Deja vacías las métricas desconocidas.
6. Resume archivos modificados, rutas, capturas antes/después, comandos ejecutados, resultados y limitaciones reales. Si un servicio externo no responde, identifica la comprobación pendiente y completa el resto. No declares publicado ni indexado lo que solo has probado en local.

Referencias de validación
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://support.google.com/webmasters/answer/7576553?hl=es
