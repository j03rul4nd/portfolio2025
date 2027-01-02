# Del perfil de Barcelona a una pieza del edificio

Investigación de dirección de arte del 2 de enero de 2027. La selección reúne trabajos reconocidos en 2026 y documentación técnica consultada para esta revisión. Los premios identifican obras que merece la pena estudiar. Su palmarés no mide la facilidad de uso de este portfolio ni la probabilidad de contratación.

## Decisión de portada

**¿Qué queda a la vista cuando retiras la fachada?** La silueta del Hotel Vela ofrece un punto de partida reconocible. El lector puede descubrir cómo encajan las disciplinas y abrir el mismo ejemplo en el producto de Joel. Esa continuidad justifica darle el primer plano a IFC Viewer Online. La simulación del almacén merece un capítulo propio sobre operaciones y colas. Al pasar del edificio al vehículo cambia la pregunta, de qué hay en un lugar a qué está pasando allí.

El [artículo del visor con la fachada seleccionada](https://www.ifcvieweronline.eu/blog/foldable-phone-ifc-viewer/) identifica arquitectura, estructura e instalaciones. La [guía del SDK](https://www.ifcvieweronline.eu/sdk/guides/) enlaza los [tres IFC de demostración en una misma vista](https://www.ifcvieweronline.eu/?model=/models/hotel-vela/BCN-IVO-ZZ-XX-M3-A-0002.ifc,/models/hotel-vela/BCN-IVO-ZZ-XX-M3-S-0002.ifc,/models/hotel-vela/BCN-IVO-ZZ-XX-M3-M-0002.ifc). Son fuentes del producto. La apertura del enlace y el renderizado de los tres archivos en un dispositivo concreto se verifican por separado.

Pie propuesto en español e inglés, respectivamente, «Hotel Vela, Barcelona · Modelo IFC de demostración» y «Hotel Vela, Barcelona · Sample IFC model». Atribuir a Joel el trabajo en el visor. No deducir una relación comercial con el hotel, la autoría del edificio ni un levantamiento fiel de sus instalaciones. Cuando se enseñen imágenes precalculadas, llamar a la acción «Ver capas» y reservar «Abrir en el visor» para la experiencia de inspección real.

## Cinco referencias premiadas en 2026

La columna central recoge hechos visibles en las obras, sus fichas o los créditos de los autores. La última columna contiene propuestas específicas para Joel. Las fechas corresponden a los reconocimientos.

| Obra y reconocimiento | Qué se puede comprobar | Aplicación al portfolio |
| --- | --- | --- |
| [Archidomo, de Akaru](https://www.cssdesignawards.com/sites/archidomo/48976/), CSS Design Awards, 13 de marzo | La [portada del estudio](https://www.archidomo.fr/) reúne fotografía, una presentación breve y accesos separados a proyectos, estudio e inmersión. Ofrece francés e inglés. | Usar la curvatura de la torre para componer el vacío que rodea la firma de Joel. Dejar navegación e idioma fuera de la escena. Dar a la foto de contexto un pie que sitúe al lector antes del dibujo técnico. |
| [Long Hoang](https://cssdesignawards.com/sites/long-hoang/50243/), CSS Design Awards, 28 de octubre | El jurado identifica el uso de WebGL. El [portfolio del autor](https://longhoang-lyo.com/) presenta su nombre, especialidad, proyectos concretos y contacto en la estructura de la página. | El propio portfolio puede demostrar capacidad técnica. Mantener el nombre, la especialidad, el caso y el correo accesibles en HTML si la escena tarda en cargar. |
| [Protecting Blue Corridors, de Ode para WWF](https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-data-visualization/364937/wwf--blue-corridors), Webby de visualización de datos | La [entrada narrativa](https://bluecorridors.org/) conduce a un [mapa por capas](https://bluecorridors.org/explore/conservation) y a un [inventario de fuentes](https://bluecorridors.org/sources). Se pueden relacionar las rutas de las ballenas con amenazas y áreas protegidas. | Separar presentación, exploración y procedencia. En el caso de Tokio distinguir el tramo reportado por la fuente de la posición intermedia estimada. En AGV mantener «Datos simulados» al lado de la misión. |
| [Searching for Birds, de Visual Cinnamon](https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-data-visualization/384216/searching-for-birds), Webby del público en visualización de datos | En [The Spark Bird](https://searchingforbirds.visualcinnamon.com/) una figura inicial se subdivide por formas, tipos y especies. La [ficha de la autora](https://www.visualcinnamon.com/portfolio/searching-for-birds/) distingue ilustración, análisis e implementación. | Enseñar primero el edificio entero, después una disciplina y finalmente un elemento. Conservar su ubicación entre vistas. Ofrecer controles directos para que el lector elija cuándo avanzar o volver. |
| [The Age of Incarceration, de Long Lead y Decimal Studios](https://winners.webbyawards.com/winners/websites-and-mobile-sites/features-design/best-individual-editorial-feature-media-company), Webby de reportaje individual de un medio | La [ficha editorial](https://longlead.com/article/age-of-incarceration) acredita la serie de entrevistas y retratos de Morgan Lieberman. Los testimonios individuales articulan el relato documental. | Aplicar el criterio de atribución. En la trayectoria, situar una fotografía autorizada de Joel junto a un recuerdo profesional concreto. En un caso de equipo, separar con verbos precisos la aportación personal y la colectiva. Evitar testimonios reconstruidos. |

## Cómo dibujar una decisión de ingeniería

El [ejemplo de filtrado BIM de Esri](https://developers.arcgis.com/javascript/latest/sample-code/building-scene-layer-filter/) distingue filtrar componentes de cortar el modelo. Su [ejemplo por planta y categoría](https://developers.arcgis.com/swift/sample-code/filter-building-scene-layer/) ofrece dos formas de acotar una selección. La [guía de Cesium sobre estilos y filtros](https://cesium.com/learn/cesiumjs-learn/cesiumjs-3d-tiles-styling/) trata expresamente las propiedades ausentes. Son precedentes de interacción en otros sistemas. La [documentación de IFC Viewer Online](https://www.ifcvieweronline.eu/sdk/guides/) incluye sus propios ejemplos de cómo vincular una escena a un artículo.

Propongo la siguiente secuencia de dirección de arte. Antes de rotular cada vista, contrastar el pie con la geometría que realmente se vea.

| Plano | Decisión visual | Pregunta que debe resolver |
| --- | --- | --- |
| Conjunto | Mantener coronación y base visibles. Conservar un fondo azul profundo continuo alrededor del modelo claro. Alinear el nombre con una zona libre de geometría. | ¿Qué edificio estoy viendo y quién ha hecho la herramienta? |
| Arquitectura | Mantener la cámara. Destacar el perfil curvo y retirar el ruido de las otras disciplinas. | ¿Qué forma define la envolvente? |
| Estructura | Mantener escala y orientación. Si aparecen los forjados, señalar uno y conservar una referencia de la silueta exterior. | ¿Dónde estaba este elemento en el conjunto? |
| Instalaciones | Reducir la presencia de las superficies que ocultan la red. Si la red queda demasiado fina en móvil, acompañarla de un detalle ampliado con su posición indicada. | ¿Por dónde discurre la instalación en el modelo? |
| Inspección | Abrir los IFC en el visor y permitir la selección. Nombrar únicamente las propiedades comprobadas en la revisión elegida. | ¿Cómo puede otra persona encontrar la misma pieza? |

**Convención gráfica propuesta.** Dar al azul la función de fondo y reservar un color de acento para el elemento seleccionado. Reforzar el estado mediante contorno, nombre de capa y control marcado. En una tabla de propiedades, escribir «Sin dato» cuando falte un campo. Un valor falso y una propiedad ausente cambian la decisión del lector. El criterio de accesibilidad aplicable exige que el color tenga una segunda señal visual cuando comunica información. [WCAG 2.2, uso del color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).

## Ritmo de reportaje y película

1. **Portada de autor.** Nombre de Joel en gran formato y especialidad legible como texto. Situar Ingreen y el producto propio en frases distintas. En escritorio, compensar el peso vertical de la torre con el título a la izquierda. En móvil, apilar nombre, oficio, figura y controles. Probar la frase española completa antes de decidir los saltos de línea.
2. **Una doble página sobre el producto.** Alternar un plano ancho de contexto y una columna breve de decisión. Dejar al pie del modelo el acceso al ejemplo completo. En el capítulo siguiente, un detalle de la aplicación debe permitir leer el dato que resuelve la pregunta. Una captura general reducida a la anchura del teléfono pierde esa función.
3. **Cambio de escala.** Pasar de la torre al plano del almacén y seguir un vehículo hasta su destino. Reservar la película para enseñar el cambio de estado en el tiempo. Si se usa una fotografía, documentar su autor, permiso y contexto. Diferenciar fotografía, render del modelo, captura del producto y recreación ilustrativa en los pies.
4. **Criterio y contacto.** Tras la prueba visual, introducir una decisión comprobable, como el [cambio de regla con su prueba de regresión](https://github.com/j03rul4nd/ifc-viewer-online/pull/1088/files) documentado en la [revisión de fuentes](05-verificacion.md). El lector puede examinar la solución, abrir la trayectoria o escribir a Joel sin ver la película.

Para vídeo bajo demanda, elegir un fotograma significativo como cartel, reservar su relación de aspecto y probar `preload="none"`. Es una indicación al navegador y conviene comprobar en red qué descarga realmente. Mantener controles accesibles, descripción textual de lo que cambia y subtítulos de la voz y sonidos relevantes cuando los haya. [Rendimiento de vídeo en web.dev](https://web.dev/learn/performance/video-performance) y [accesibilidad audiovisual del W3C](https://www.w3.org/WAI/media/av/).

## Prueba editorial antes de aprobar el diseño

- Con la película detenida y la red limitada, ¿se entiende el oficio de Joel, la autoría del producto y cómo escribirle?
- Con el móvil en vertical, ¿se puede cambiar de disciplina con un toque y reconocer qué se ha ocultado sin leer texto diminuto dentro de una imagen?
- Al abrir el producto, ¿se conserva el ejemplo anunciado? ¿El estado inicial y los rótulos corresponden a los archivos enlazados?
- Con el color desactivado o el movimiento reducido, ¿sigue siendo posible distinguir la selección y recorrer el mismo relato?
- Si un CTO pregunta qué decidió Joel, ¿hay una explicación y una prueba enlazada antes del cierre?

Estas preguntas son criterios de revisión. Para medir su efecto habría que observar a lectores realizando las tareas y documentar los resultados.

## Decisiones de la segunda versión

Una referencia de diseño orienta la exploración. El criterio para quedarse con una idea es lo que permite hacer a la persona que evalúa a Joel. [It’s Nice That sobre las tendencias gráficas de 2026](https://www.itsnicethat.com/features/forward-thinking-graphic-trends-2026-graphic-design-120126) y [Creative Bloq sobre el papel de la web propia](https://www.creativebloq.com/professional-development/creative-careers/in-the-age-of-social-media-do-designers-still-need-a-website-in-2026) aportan contexto profesional. No hay un porcentaje de contratación atribuible a ninguna de estas decisiones.

### Leer primero, explorar después

El nombre, la especialidad y el vínculo con Ingreen y con IFC Viewer Online se pueden leer antes de tocar nada. Un fundador puede ver la película en 23 segundos. Un responsable de ingeniería puede quitar la fachada y comprobar si reconoce el núcleo, los forjados y los conductos. Después puede abrir los modelos originales. En las fichas anteriores de Joel, la identidad visual de cada aplicación ayuda a situar la época y el trabajo realizado. Se conservan incluso las diferencias de interfaz entre productos.

- La cabecera reúne un monograma JB propio, proyectos, notas, perfil, tema, idioma y contacto. La decisión IFC 4.3 se descubre desde el problema de la tubería, el perfil o el caso. Como rótulo de navegación, «Decisiones» exigía adivinar qué contenía.
- El nombre usa Instrument Serif local a peso 400. La cursiva distingue el segundo apellido. La línea de profesión, la explicación y los vínculos pasan a Inter variable. Así se puede reconocer al autor a distancia y leer el oficio sin descifrar letras de exposición. Ningún título forma parte de una captura.
- La portada se ajusta al ancho y a la altura. Con 1440 × 900, el nombre ocupa dos líneas de aproximadamente 144 px con interlínea 0,89. A 375 px se compone en una línea de unos 57 px. El cuerpo de los artículos ocupa hasta 68ch y mantiene interlineado 1,68 o 1,62 en móvil. El espacio antes de un subtítulo es mayor que después, para agruparlo con su párrafo. La columna larga permanece estrecha aunque la ilustración pueda crecer. Se probaron caracteres acentuados, interletrado aumentado y raíz al 200 %. Véase [web.dev sobre tipografía adaptable](https://web.dev/learn/design/typography).
- Inter 400 para leer, en torno a 500 para orientar y 650 para destacar el valor o el término que cambia una decisión. Un párrafo con tres ideas compite con sus propias negritas. Se prefiere separar las ideas o mover una al gráfico. El monoespaciado se limita a valores, código y etiquetas cortas.
- El papel claro usa tinta #102238 sobre #f7f6f1, enlaces #07578c y cobre #a44214. La versión nocturna usa marfil #faf6ed sobre #081321, texto secundario #c0ccda y ámbar #ffbd83. El agua de puntos pierde intensidad a la izquierda para mantener despejado el texto. Las disciplinas tienen nombre, símbolo y raya de selección. El idioma activo también lleva subrayado.

### Movimiento con una causa visible

La inclinación distingue los pisos superpuestos. Al elegir estructura, un plano de corte retira el cerramiento. Al aislar instalaciones, los forjados se convierten en referencia tenue. La cámara acompaña el cambio con un giro corto. El arrastre horizontal mantiene el desplazamiento vertical de la página y los botones permiten rotar sin arrastrar. La animación se detiene al completar la acción. En movimiento reducido el estado se aplica de inmediato. Se conserva el vídeo bajo demanda.

Los iconos se trazan en una caja de 24 unidades. El gesto de separar losas, el recorrido de una tubería y la flecha de órbita se refieren a operaciones distintas. Las aperturas usan diálogos nativos. Cerrar la película detiene la reproducción y devuelve el foco. La navegación normal, los textos y los enlaces permanecen disponibles con JavaScript desactivado.

### Búsqueda y contratación

Cada título de búsqueda contiene el concepto por el que se llega y la autoría. Dentro de la página, el H1 cuenta la historia concreta. En GISize BIM se combinan la marca en el título y el caso de la válvula en el titular visible. Las imágenes principales llevan alternativas contextuales, dimensiones y variantes de ancho. Las dos portadas sociales identifican a Joel en su idioma. Estas decisiones aplican las recomendaciones de Google sobre [títulos](https://developers.google.com/search/docs/appearance/title-link) e [imágenes](https://developers.google.com/search/docs/appearance/google-images). Se mantiene una URL por idioma sin redirección automática.

La prueba más sólida de autonomía es el recorrido desde una incidencia externa hasta el test que la reproduce. El caso de Ingreen explica el criterio de integración con una recreación propia. Se ha evitado deducir liderazgo formal, impacto económico o atribución de contratos a partir del tamaño de los clientes. Para comprobar si el relato convence a un CTO siguen haciendo falta entrevistas y datos de uso.
