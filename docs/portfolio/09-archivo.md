# Archivo de arte y procedencia

Las imágenes editadas se publican en public/art y los vídeos en public/film. Los originales de trabajo, fotogramas y capturas masivas se generan en .qa, fuera de Git. Todos los recursos de portada se sirven desde el propio dominio.

## Barcelona

Los IFC de arquitectura, estructura e instalaciones están en public/models/hotel-vela de IFC Viewer Online. La ruta pública y el contexto del modelo están en [la investigación](08-referencias-editoriales.md). Es una referencia aproximada para demostrar el producto. La banda ámbar separa visualmente una planta. Ningún color representa ocupación, estado, avería ni una medición en directo.

1. Ejecutar `node scripts/vela.mjs ../ifc` con un checkout de IFC Viewer Online que contenga los tres archivos y web-ifc instalado. Ajustar la ruta al checkout. El conversor extrae los materiales y guarda posiciones en centímetros, índices y aristas en un fichero binario comprimido. El resultado actual ocupa 93.151 bytes.
2. Ejecutar `node scripts/sea.mjs` para regenerar el campo de olas determinista. Es un fondo ilustrativo sin valor cartográfico.
3. Ejecutar el build y abrir Astro preview en el puerto 4367. Ejecutar `node scripts/vela-posters.mjs` con CHROME_BIN si la instalación local de Chromium lo requiere. Volver a compilar para incorporar las imágenes a dist. La miniatura plana permanece disponible si falta WebGL2 o la descompresión del navegador.
4. Comprobar [fachada](screens/vela-0.webp), [estructura](screens/vela-1.webp) e [instalaciones](screens/vela-2.webp). Para las tarjetas sociales se usó el navegador a 1200 × 630, tema oscuro, sin controles y con la dirección de la web. Conservar ambos idiomas.

## Película de IFC Viewer Online

Montaje de 23 segundos sin sonido, H.264, 1280 × 720, 30 fps. Procede de public/media/film de IFC Viewer Online en la revisión 0c361f8c97e2ff2d99c3dfe2752ba8f3713b389d. Se unieron mansion.mp4 de 2,3 a 17,8 s y en/cover.mp4 de 29,8 a 37,3 s. El póster sale de mansion.mp4 a 9,25 s. Las vistas de Wukang Mansion y Shanghai Tower son renders. [Créditos de la película](https://www.ifcvieweronline.eu/media/film/CREDITS.txt) y [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

## Depósitos y almacén

La instalación se modeló en Blender para ilustrar el ejemplo independiente de los dos sensores. El nivel 68 % y el criterio de caducidad de diez segundos son didácticos. El vídeo mueve la cámara hacia el indicador. La pérdida de señal se prueba en la guía MQTT. No se muestran instalaciones, proyectos ni datos internos de Ingreen.

Con Blender 4.5, crear .qa y ejecutar `blender -b -t 4 --factory-startup --python scripts/plant.py` para el póster. Repetir añadiendo `-- motion` para generar 96 fotogramas. Codificar desde la raíz con `ffmpeg -framerate 24 -i .qa/plant/pan%03d.jpg -c:v libx264 -movflags +faststart -threads 3 -preset slow -crf 24 -pix_fmt yuv420p -an public/film/plant.mp4`. Derivar los WebP de 1440 y 570 píxeles desde poster.jpg con sharp y calidad 86. El almacén mantiene su propio generador en scripts/art.py. Las posiciones y el estado de los vehículos son una instantánea recreada.

## Fotografías y capturas históricas

Selección tomada del [portfolio de Joel de 2024](https://github.com/j03rul4nd/Portfolio2024/tree/58f7bd29b53efa752372e3d3987d843fc3948bad/public/images). Se conserva la interfaz de la época. Son material de archivo y no acreditan responsabilidad sobre un despliegue concreto. La ampliación muestra la imagen plana. La perspectiva de GISize Maps se aplica únicamente en CSS.

| Uso | Original en public/images | Tratamiento |
| --- | --- | --- |
| Perfil | aboutMe/profile.jpg | Recorte interior centrado y escala de grises |
| GISize BIM | projects/covergisizebim.png | Vista de modelo y plano |
| GISize Maps | blog/gisizemaps/geospatial_4.png | Retirar los primeros 48 px de la ventana |
| Scheduler | projects/schreduler/gisizeSchredulerCover.png | Conservar la presentación del módulo |
| ZentCore | blog/ZentinelMDS/Coverportada_dashboard.png | Conservar el montaje de pantallas |

Las capturas se convirtieron a WebP de calidad 86 con una variante de 570 px y otra de hasta 1440 px, sin ampliar el original. Las demás escenas del visor se documentan en el [README](../../README.md).
