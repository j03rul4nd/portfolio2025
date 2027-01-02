# Archivo de arte y procedencia

Las imágenes editadas se publican en public/art y los vídeos en public/film. Los originales de trabajo, fotogramas y capturas masivas se generan en .qa, fuera de Git. Todos los recursos de portada se sirven desde el propio dominio.

## Barcelona

Los IFC de arquitectura, estructura e instalaciones están en public/models/hotel-vela de IFC Viewer Online. La ruta pública y el contexto del modelo están en [la investigación](08-referencias-editoriales.md). Es una referencia aproximada para demostrar el producto. La banda ámbar separa visualmente una planta. Ningún color representa ocupación, estado, avería ni una medición en directo.

1. Ejecutar `node scripts/vela.mjs ../ifc` con un checkout de IFC Viewer Online que contenga los tres archivos y web-ifc instalado. Ajustar la ruta al checkout. El conversor extrae los materiales y guarda posiciones en centímetros, índices y aristas en un fichero binario comprimido. El resultado actual ocupa 93.151 bytes.
2. Ejecutar el build y abrir Astro preview en el puerto 4367. Ejecutar `node scripts/vela-posters.mjs` con CHROME_BIN si la instalación local de Chromium lo requiere. Volver a compilar para incorporar las imágenes a dist. La miniatura plana permanece disponible si falta WebGL2 o la descompresión del navegador.
3. Comprobar [fachada](screens/vela-0.webp), [estructura](screens/vela-1.webp) e [instalaciones](screens/vela-2.webp). Para las tarjetas sociales se usó el navegador a 1200 × 630, tema oscuro, sin controles y con la dirección de la web. Conservar ambos idiomas.

## Película de IFC Viewer Online

Montaje de 23 segundos sin sonido, H.264, 1280 × 720, 30 fps. Procede de public/media/film de IFC Viewer Online en la revisión 0c361f8c97e2ff2d99c3dfe2752ba8f3713b389d. Se unieron mansion.mp4 de 2,3 a 17,8 s y en/cover.mp4 de 29,8 a 37,3 s. El póster sale de mansion.mp4 a 9,25 s. Las vistas de Wukang Mansion y Shanghai Tower son renders. [Créditos de la película](https://www.ifcvieweronline.eu/media/film/CREDITS.txt) y [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

## Depósitos y almacén

La instalación se modeló en Blender para ilustrar el ejemplo independiente de los dos sensores. El nivel 68 % y el criterio de caducidad de diez segundos son didácticos. El vídeo mueve la cámara hacia el indicador. La pérdida de señal se prueba en la guía MQTT. No se muestran instalaciones, proyectos ni datos internos de Ingreen.

Con Blender 4.5, crear .qa y ejecutar `blender -b -t 4 --factory-startup --python scripts/plant.py` para el póster. Repetir añadiendo `-- motion` para generar 96 fotogramas. Codificar desde la raíz con `ffmpeg -framerate 24 -i .qa/plant/pan%03d.jpg -c:v libx264 -movflags +faststart -threads 3 -preset slow -crf 24 -pix_fmt yuv420p -an public/film/plant.mp4`. Derivar los WebP de 1440 y 570 píxeles desde poster.jpg con sharp y calidad 86. El almacén mantiene su propio generador en scripts/art.py. Las posiciones y el estado de los vehículos son una instantánea recreada.

## Fotografías y capturas históricas

Las dos fotos personales proceden de Joel. El retrato de joel.jpeg se convierte a WebP de 360 y 800 px y la fotografía de sendero de image 12.jpg a 640 y 1280 px. Se omiten los metadatos de cámara. El retrato aparece en el recorrido profesional y el paisaje cierra la página de perfil.

Selección tomada del [portfolio de Joel de 2024](https://github.com/j03rul4nd/Portfolio2024/tree/58f7bd29b53efa752372e3d3987d843fc3948bad/public/images). Se conserva la interfaz de la época. Son material de archivo y no acreditan responsabilidad sobre un despliegue concreto. La ampliación muestra la imagen plana.

| Uso | Original en public/images | Tratamiento |
| --- | --- | --- |
| GISize BIM | projects/covergisizebim.png | Vista de modelo y plano |
| GISize Maps | blog/gisizemaps/geospatial_4.png | Retirar los primeros 48 px de la ventana |
| Scheduler | projects/schreduler/gisizeSchredulerCover.png | Conservar la presentación del módulo |
| ZentCore | blog/ZentinelMDS/Coverportada_dashboard.png | Conservar el montaje de pantallas |

Las capturas se convirtieron a WebP de calidad 86 con una variante de 570 px y otra de hasta 1440 px, sin ampliar el original. Las demás escenas del visor se documentan en el [README](../../README.md).

## Siete portadas de proyecto

[Comparativa de escritorio](screens/projects.webp) · [Comparativa en móvil](screens/projects-mobile.webp) · [Recorrido de IFC Viewer Online](screens/ifc.webp)

El primer plano plantea una pregunta que se puede investigar en tres pasos. Después, las fichas separan el ejemplo didáctico de la aportación profesional de Joel. Las maquetas de Three.js son originales, construidas para este portfolio. Los rótulos «Recreación 3D» distinguen estas ilustraciones de las capturas de archivo, los IFC descargables y los vídeos. Los valores ficticios sirven para razonar sobre una decisión.

| Proyecto | Recurso y acción | Qué se puede comprobar |
| --- | --- | --- |
| IFC Viewer Online | Acero sobre líneas de flujo. Arranque, parada y despiece del ventilador | La ficha de #239 en Envalira da la potencia nominal. Para conocer el consumo hace falta otra fuente. El despiece es ilustrativo. |
| Almacén | Maqueta de almacén. El AGV-03 viaja desde la estantería al muelle D2 | El destino aparece antes de la llegada. Tres misiones con el mismo destino pueden estar en fases distintas. |
| Ingreen | Depósitos de vidrio y indicador de nivel. Avance de 0 a 10 y 11 segundos | Al caducar el dato desaparece el nivel. El modelo evita representar un vaciado. Una lectura tardía se descarta. Ejemplo independiente de cualquier instalación de la empresa. |
| GISize BIM | Conjunto de válvula y tuberías. Retirar un muro, aislar la válvula y restituir el conjunto | La visibilidad de las piezas adyacentes determina si se puede seguir la línea. |
| GISize Maps | Maqueta de dos orillas. Activar la alarma y recorrer el puente | El cambio de estado conserva las referencias de acceso. El barrio se diseñó para este ejercicio. |
| GISize Scheduler | Esfera mecánica de dos agujas. Desplazar dos agujas y comprobar la hora de revisión | Mover el inicio conserva el intervalo previsto. La hora programada por sí sola no acredita ejecución. |
| ZentCore | Osciloscopio. Mostrar un hueco, interpolar y rastrear las muestras | El trazo discontinuo deja ver dónde faltan lecturas. El instrumento es una metáfora visual del historial. |

El generador `node scripts/study-posters.mjs` usa las mismas cámaras, materiales y posiciones de los controles. Para cada caso crea dos copias de la primera vista a 650 y 1250 px y dos estados secundarios a 900 px. El lote de 28 WebP en public/studies suma 1.204.662 bytes. Se versionan para que el build funcione sin navegador ni GPU.

Para revisar, compilar y servir según el [README](../../README.md), ejecutar `node scripts/studies.mjs` y comprobar los fotogramas de .qa/studies. Revisar también el control con flechas y movimiento reducido. La pérdida del contexto WebGL recupera las vistas estáticas. El motor deja de animar al ocultar la página.
