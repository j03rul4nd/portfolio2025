# Auditoría de joelbenitez.dev

Comparativa del 1 y 2 de enero de 2027. Producción en Vercel y rama de partida `master` en [02184d2](https://github.com/j03rul4nd/portfolio2025/tree/02184d2f3fde57be68a43ac295caf85dd9bf0b1e). El despliegue de producción consultado en GitHub apuntaba a esa revisión. La nueva versión se comprobó en local.

## Inventario y decisiones

El sitemap anterior contenía 18 rutas. Se mantienen `/`, `/about/`, `/contact/`, `/projects/`, `/impact/`, los cuatro casos en `/CasesStudy/`, `/blog/` y las seis rutas de artículos con contenido específico. Las tres rutas con nombres heredados sobre producto y MCP conservan su dirección con textos nuevos. Se retiran los resultados comerciales sin verificar y la promoción de RapidInvoice. Los dos ejemplos de plantilla `/blog/second-post/` y `/blog/using-mdx/` pasan a `/blog/` mediante redirecciones permanentes en vercel.json. Astro preview no interpreta las reglas de Vercel.

Se incorporan AGV, IFC Viewer Online, Ingreen y dos guías, para 21 URL inglesas. Las 21 españolas tienen rutas equivalentes con el prefijo /es/. El [mapa editorial](portfolio/07-mapa-editorial.md) contiene título, H1, intención, audiencia, promesa y enlaces por URL. La [investigación contrastada](portfolio/05-verificacion.md) separa autoría, experiencia de equipo y contexto de contratación. La [revisión visual](portfolio/06-tipografia-y-criterio.md) explica los cambios de jerarquía, color y legibilidad.

Antes, cinco rutas principales compartían metadatos. Ahora cada URL tiene H1, título y descripción únicos, canónica HTTPS propia, tres alternates recíprocos, JSON-LD y metadatos sociales locales. Se conserva el RSS inglés. Los enlaces entre guía y caso mantienen el idioma. La página de error devuelve 404 en el servidor local, lleva noindex y ofrece las dos entradas. El sitemap conserva solo páginas navegables. Referencias de [Google sobre idiomas](https://developers.google.com/search/docs/specialty/international/localized-versions) y [perfil](https://developers.google.com/search/docs/appearance/structured-data/profile-page).

## Medición previa a las portadas de proyecto · 8224454

Chromium headless en Windows, sesión independiente por URL, altura 900 px, DPR 1, sin emulación de red lenta o CPU. Una visita por combinación. Se sumó encodedDataLength de los eventos Network.loadingFinished observados por el cliente CDP de la página hasta cinco segundos después de DOMContentLoaded. Los subframes en otros procesos pueden quedar fuera. El navegador recogió LCP y cambios de layout sin interacción en la misma ventana. Para el ancho de 375 px se activó la emulación móvil. No son resultados de campo.

| URL y ancho | Bytes en producción anterior | Bytes en preview local | Solicitudes observadas | LCP observado antes / local | CLS observado antes / local |
| --- | ---: | ---: | --- | --- | --- |
| / · 375 | 3.308.233 | 510.899 | 37 / 14 | 3.556 / 208 ms | 0 / 0 |
| / · 1440 | 3.308.621 | 736.119 | 37 / 14 | 764 / 204 ms | 0,00007 / 0,02051 |
| /CasesStudy/gisizebim/ · 375 | 1.163.136 | 138.012 | 14 / 9 | 648 / 100 ms | 0 / 0 |
| /CasesStudy/gisizebim/ · 1440 | 775.214 | 180.000 | 14 / 9 | 632 / 128 ms | 0,00008 / 0,00575 |

El servidor, la compresión y la latencia difieren. Estos resultados describen la carga observada y no predicen el LCP de producción. En disco, public/ pasa de 7.972.115 bytes a 6.445.892 bytes, incluidos 3.686.511 bytes de vídeo bajo demanda. Se eliminaron imágenes de plantilla y material de facturación, el iframe Spline, dos fuentes redundantes, la carga global de MapLibre, Chart.js y React y el componente de facturas. Se sirven variantes WebP locales, tamaño reservado, prioridad alta para la imagen del Hotel Vela en portada, carga diferida en contenido posterior y controles HTML sin exigir un motor 3D. Las escenas completas se abren fuera del portfolio por decisión del lector.

## Revisión de los proyectos · d34909a

Esta versión intermedia añade [siete escenas originales](portfolio/09-archivo.md) y sus alternativas estáticas. El directorio public ocupa 7.822.763 bytes, incluidos ambos vídeos y 1.376.872 bytes de vistas WebP. Es el tamaño de todos los archivos estáticos en disco. El visitante recibe los recursos correspondientes a su recorrido.

Repetí la medición local en contextos nuevos de Chromium, hasta tres visitas en paralelo, con el mismo intervalo de cinco segundos, altura 900 px y DPR 1. La portada inglesa registró 515.055 bytes en móvil y 740.275 en escritorio. Los números de la tabla son bytes transferidos en las páginas españolas antes de tocar los controles. La caché, la altura de pantalla y la proximidad de las imágenes con carga diferida pueden alterar el resultado.

| Página | 375 px | 1440 px |
| --- | ---: | ---: |
| IFC Viewer Online | 170.798 | 214.222 |
| Almacén | 239.544 | 297.946 |
| Ingreen | 280.887 | 298.909 |
| GISize BIM | 207.978 | 259.144 |
| GISize Maps | 239.146 | 293.820 |
| GISize Scheduler | 231.243 | 351.067 |
| ZentCore | 214.306 | 352.702 |

El CLS observado en esas siete páginas fue 0 en móvil y entre 0 y 0,0027 en escritorio tras precargar las tres fuentes usadas en la primera pantalla. En la pasada anterior Ingreen había registrado 0,089 en escritorio. Es una muestra local por combinación.

Vite avisa del tamaño del módulo 3D compartido, 521 kB minificado y 136 kB con gzip. Ninguna de las catorce visitas a los casos solicitó ese módulo ni los MP4 durante la carga inicial. La primera interacción con movimiento habilitado importa Three.js. Con movimiento reducido se pueden elegir las tres posiciones como imágenes. `node scripts/studies.mjs` comprobó las 21 posiciones en Chromium con WebGL por software, la secuencia de reproducción y la alternativa sin JavaScript. En WebKit y Chromium se probaron además los tres controles táctiles de cada ficha en ambos idiomas.

## Revisión de identidad y posicionamiento

El título principal y el título de búsqueda comienzan con la especialidad. [Criterios y contraste](portfolio/10-referencias.md) y [consultas objetivo](seo-90-days.md). Los datos anteriores corresponden a revisiones previas. En esta versión el módulo diferido de Three.js pesa 525 kB minificado y 136 kB con gzip. Se ha retirado el fondo de olas, añadido las dos fotos proporcionadas y sustituido los renders de los casos.

Medición final en local siguiendo el procedimiento anterior. En la portada inglesa se observaron 414.332 bytes a 375 px y 698.230 a 1440 px. En los siete proyectos en español, entre 172.025 y 286.094 bytes iniciales a 375 px. El directorio public suma 7.923.303 bytes. La prueba de espaciado detectó un desbordamiento en la cabecera española al ampliar el texto al 200 %. Se corrigió el flujo de navegación y se repitió la prueba en los dos motores sin incidencias. Se verificó el enfoque del primer enlace al abrir el menú, el retorno con Escape y el contraste en diez páginas oscuras.

## Comprobaciones

- Node 22.15.0 y npm 11.3.0. Build de partida con 18 páginas. `npm run check` en la rama nueva supera cuatro pruebas de IFC y telemetría y genera 43 HTML, incluida la 404. La comprobación de TypeScript estricta de los módulos de datos también pasa.
- `node scripts/audit.mjs --external` detectó cero incidencias en HTML, enlaces internos, anclas, assets, metadatos, idioma, JSON-LD, sitemap, robots, RSS y profundidad. La sintaxis y los tipos esperados se validaron localmente. La aparición de resultados enriquecidos queda fuera del alcance de esta prueba.
- Se solicitaron las 34 URL externas con GET y seguimiento de redirecciones. 33 devolvieron 200. LinkedIn devolvió 999 al cliente automático. El enlace coincide con el perfil público de GitHub. Revisarlo manualmente tras la publicación. Un 200 de entrada no garantiza disponibilidad futura, datos en directo ni capacidad de renderizado de la GPU.
- `node scripts/browser.mjs` recorrió 43 destinos en Chromium a 375, 768 y 1440 px, tomó 129 capturas y ejecutó axe a 375 y 1440 px. También probó contenido sin JS a 320 px, movimiento reducido, teclado, idioma, atrás, correo, escenas, vehículos, ventiladores y simulación MQTT. Sin incidencias detectadas en la última pasada.
- `node scripts/reading.mjs` recorrió 42 rutas en WebKit 27.2 y Chromium 159 con interacción táctil, ancho 390, orientación horizontal 844, espaciado modificado y tamaño de raíz al 200 % en escritorio. Sin desbordamiento detectado. Se corrigieron el nombre accesible de EN/ES, la identificación de enlaces en la fuente de Envalira, la cuadrícula que sobresalía en móvil y el texto de la ficha AGV. Faltan Safari físico, lector de pantalla y pruebas con personas. Las herramientas automáticas no certifican conformidad integral.
- En la demo publicada de almacén se abrió Fleet en escritorio y móvil. AGV-01, 03 y 04 compartían D2 en la muestra observada. Un destino compartido no confirma espera. La portada ilustra una instantánea con posiciones recreadas. El estado del visor externo cambia con el tiempo.
- Se abrió walls.ifc en el visor publicado y se seleccionó Wall A. El panel mostró #27 y el GlobalId esperado. Durante esa sesión se observaron solicitudes de servicio y de medición, sin evidencia de carga del archivo en ese recorrido. No se generaliza la observación a almacenamiento, enlace compartido ni todas las funciones del producto.

## Lectura de contratación y límites

Antes de pedir una conversación, un responsable técnico puede comprobar producto, una decisión de arquitectura y una corrección discutida con un usuario. El papel individual en GISize se ilustra con el trabajo junto a diseño y con las guías para integradores. Ingreen se explica con datos sintéticos. Para afirmar un resultado empresarial o un efecto en el equipo harían falta evidencia adicional y autorización. No se publican cifras de contratación como logros, resultados de ahorro, cargos de dirección, testimonios ni fotografías de clientes.

No se encontró un proveedor de analítica conectado al sitio ni acceso a datos de Search Console en esta sesión. El evento local `portfolio:event` solo emite nombre, ruta sin consulta, idioma e identificador de proyecto cuando procede. Ningún destino de analítica está activo. Los pasos de verificación, consentimiento y seguimiento están en [el plan de 90 días](seo-90-days.md). No se ha modificado el dominio, indexación ni producción.

En la segunda pasada, la prueba del tema oscuro cubrió diez rutas representativas con axe. El recorrido de la portada reprodujo la película, giró la maqueta, cambió de disciplina y comprobó que la película no se solicitase antes de abrirla. Se verificaron también la animación de los depósitos y la ampliación de la captura de GISize BIM. Se corrigieron los eventos del puntero de la película, un error del inicializador en páginas sin visor y el contraste de la ola bajo el texto en el tema claro.

## Capturas

[Los siete casos en escritorio](portfolio/screens/projects.webp) · [Los siete casos en móvil](portfolio/screens/projects-mobile.webp)

[Arquitectura](portfolio/screens/vela-0.webp) · [Estructura](portfolio/screens/vela-1.webp) · [Instalaciones](portfolio/screens/vela-2.webp)

[Inicio anterior](portfolio/screens/antes.webp) · [Inicio actual](portfolio/screens/inicio.webp) · [Móvil anterior](portfolio/screens/antes-movil.webp) · [Móvil actual](portfolio/screens/inicio-movil.webp) · [Página completa en WebKit](portfolio/screens/webkit-es.webp) · [Caso IFC en español](portfolio/screens/ifc.webp)
