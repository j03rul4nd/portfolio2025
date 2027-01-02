# Joel Benítez Donari · joelbenitez.dev

Portfolio estático en Astro. Inglés en la raíz y español en /es/. El visor 3D y sus modelos grandes se abren en IFC Viewer Online. La lectura y las ilustraciones principales funcionan sin WebGL.

## Desarrollo

Con Node 22 y npm, ejecutar `npm ci`, después `npm run dev`. Para probar el resultado estático, ejecutar `npm run check` y `npm run preview -- --host 127.0.0.1 --port 4367`.

En una segunda terminal se pueden ejecutar las siguientes pruebas.

- `node scripts/browser.mjs` toma capturas en .qa/screens, comprueba los recorridos y ejecuta axe. Usa Chrome instalado o CHROME_BIN con la ruta del ejecutable Chromium.
- `node scripts/reading.mjs` prueba legibilidad y tacto con WebKit y Chromium. Indicar WEBKIT_BIN y CHROME_BIN para usar binarios existentes. Si no están disponibles se pueden instalar con `npx playwright-core install chromium webkit` y especificar los ejecutables. BASE_URL permite cambiar el servidor de pruebas.
- `node scripts/studies.mjs` comprueba las siete recreaciones 3D en Chromium, sus tres estados, la carga bajo demanda y las vistas estáticas sin JavaScript. Usa CHROME_BIN y BASE_URL como las pruebas anteriores.
- `node scripts/audit.mjs --external` valida dist sin red y lista las URL externas para comprobarlas aparte.

## Edición

Las rutas y traducciones parten de src/data/pages.ts, work.ts, previous.ts y notes.ts. El layout centraliza idioma, datos estructurados y navegación. Cada ruta nueva necesita título, descripción, enlaces entrantes y contraparte real en ambos idiomas. Las guías y sus ejemplos se mantienen juntos en src/components/Guide.astro, public/examples y tests. La ficha de Envalira conserva los identificadores de la escena. El mapa de enlaces y las capturas en docs documentan esta revisión.

Las escenas de los casos están en `src/scene/studies/`. Los textos y estados se editan en `src/data/studies.ts`. Para actualizar las vistas estáticas tras cambiar la geometría, ejecutar `node scripts/study-posters.mjs` antes del build. Se puede acotar por caso, por ejemplo `node scripts/study-posters.mjs ifc ingreen`. Usa Chrome o CHROME_BIN.

El almacén está versionado en WebP. Para regenerarlo, crear .qa, ejecutar `blender -b -t 6 -P scripts/art.py -- warehouse` y ejecutar `node scripts/media.mjs`. Verificar las coordenadas PINS con las etiquetas del almacén si cambia la cámara. No se necesita Blender en el build.

Las capturas de [Tokio](https://www.ifcvieweronline.eu/blog/ifc-station-live-trains-tokyo/), [Envalira](https://www.ifcvieweronline.eu/blog/tunnel-bim-model-ventilation-systems/) y [Shanghái](https://www.ifcvieweronline.eu/) proceden de IFC Viewer Online. Las imágenes de estación y túnel se optimizaron desde station-live-trains-1600x900.jpg, station-live-trains-3.jpg, station-live-trains-4.jpg y tunnel-at-work-1600x900.jpg en /blog/images/. La vista urbana procede de /images/home/ifc-viewer-online-shanghai-ifc-models-3d-city-map-1920.webp. Se usan copias locales WebP de ancho 640, 1200 y, en la galería, 1536 px. Las atribuciones y límites del modelo se detallan en [la verificación](docs/portfolio/05-verificacion.md).

La portada utiliza geometría IFC procesada sin conexión. El tema sigue al sistema hasta que se pulsa el selector de la cabecera. La preferencia queda en localStorage bajo `joel-theme`. El [inventario de medios](docs/portfolio/09-archivo.md) recoge fuentes, comandos de generación, tratamiento visual y comprobaciones.

## Investigación y QA

- [Cinco documentos originales](docs/portfolio/README.md)
- [Contraste de fuentes](docs/portfolio/05-verificacion.md)
- [Tipografía y criterio visual](docs/portfolio/06-tipografia-y-criterio.md)
- [Mapa editorial](docs/portfolio/07-mapa-editorial.md)
- [Dirección de arte y estudios de 2026](docs/portfolio/08-referencias-editoriales.md)
- [Tipografía, contraste y referencias profesionales](docs/portfolio/10-referencias.md)
- [Mediciones y capturas](docs/seo-baseline.md)
- [Plan de búsqueda y contacto](docs/seo-90-days.md)
