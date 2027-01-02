# Cómo se lee el portfolio

Revisión de diseño del 2 de enero de 2027. El lector de referencia es un CTO que dispone de un minuto o un ingeniero que llega desde una consulta concreta. La primera persona debe poder abrir una prueba de producto y contactar. La segunda debe poder seguir un ejemplo sin conocer a Joel.

## Primera iteración de lectura

La versión de trabajo descrita en este apartado se conserva para comparar los criterios. En la revisión posterior se sustituyeron la tipografía de titulares, la portada, la paleta y la organización de los casos. Las [decisiones vigentes](08-referencias-editoriales.md) se acompañan de [capturas y pruebas](../seo-baseline.md).

- **Una idea por nivel.** El H1 de la portada nombra la especialidad. La primera frase identifica a quién sirve el software. El segundo enunciado separa la I+D en Ingreen del producto propio. El lector puede abrir el visor desde ese texto. En los casos, el primer párrafo parte de una decisión del usuario y la presentación del rol aparece antes del análisis. La guía de [estructura de GOV.UK](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/clear-structure/) recomienda adelantar lo importante para facilitar el barrido visual.
- **Una familia de lectura.** Inter variable en WOFF2 local para el alfabeto latino, con una familia de sistema de reserva. El cuerpo usa peso 400, los títulos 560–590 y las acciones 550–620. La negrita de 650 se reserva a identificadores y diferencias que cambian una tarea, por ejemplo el nombre del muro. La tipografía monoespaciada distingue datos breves y código. En lectura larga, mantener el espaciado natural de las letras. En la portada se pasó de −0,062 em a −0,044 em y de 1,035 a 1,07 de interlineado para separar mejor palabras y renglones.
- **Ritmo y medida.** El [US Web Design System](https://designsystem.digital.gov/components/typography/) propone unas 66 letras como objetivo de lectura prolongada, admite variaciones y recomienda moderar mayúsculas y negritas. Se limita la columna a 66ch. La unidad ch mide el avance del cero y no garantiza un número exacto de caracteres. Párrafo técnico de unos 18 px con interlineado 1,68 en escritorio, 16 px y 1,58 en móvil para una raíz de 16 px. Se respeta el tamaño de letra elegido en el navegador. Los títulos de guía tienen más aire antes que después para que se lean junto al párrafo que presentan.
- **Márgenes.** La página ocupa el 90 % a 375 px y el 89 % a 1440 px, con un máximo de 1320 px. La medida de la prosa es independiente de la de los planos. Reservar la anchura grande para comparar, como en la figura de los ventiladores. Las acciones de cierre son más pequeñas en los casos y artículos. No deben confundirse con un segundo titular principal.
- **Color.** Sobre el grafito `#101214`, el marfil `#f3f5f2` alcanza 17,1:1, el secundario `#b0b8bd` 9,3:1 y el lima `#bef86b` 15,0:1, según luminancia relativa sRGB. Estas cifras corresponden a pares planos. El texto sobre las capturas lleva fondo oscurecido y requiere comprobación visual aparte. El idioma activo está subrayado, los estados de la estación se describen con texto y el ventilador seleccionado lleva número y contorno.
- **Safari.** Las imágenes reservan espacio. Los controles de selección son radios o botones nativos. Se evita depender de hover, arrastre o animación. El ajuste de líneas es progresivo. [WebKit explica la diferencia entre balance y pretty](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/). El primero se usa en encabezados cortos y el segundo en párrafos. Un navegador que los ignore debe conservar contenido, orden y navegación.

Estas medidas son decisiones editoriales. WCAG permite excepciones de tamaño y separación de objetivos y establece condiciones concretas sobre la capacidad de modificar el espaciado. Las pruebas alteran estos valores en lugar de imponerlos a todos los lectores. [Objetivos táctiles](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) y [espaciado del texto](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).

## Cómo detectar una solución genérica

El [taller de i3DESIGN](https://note.com/aitria_design/n/n3d8da4321ae7?hl=en) señala problemas de énfasis, exceso de elementos y falta de consistencia. En [este debate de Hacker News](https://news.ycombinator.com/item?id=49290499) algunos lectores asocian ciertas combinaciones de fuentes, degradados y controles con plantillas, mientras otros valoran que los controles sean familiares. En [otro hilo](https://news.ycombinator.com/item?id=48332151) se critica la repetición de tarjetas y decoración. Son observaciones cualitativas de participantes. No permiten detectar la procedencia de un diseño ni predecir su conversión.

| Pregunta de revisión | Decisión aplicada |
| --- | --- |
| ¿Podría cambiarse el nombre de Joel por el de cualquier programador? | Se sustituyó la promesa comercial por un almacén inspeccionable, capturas del visor, el identificador de un ventilador y la incidencia 1087. |
| ¿La sección necesita una tarjeta? | La cronología, el índice de casos y los artículos se recorren como listas. Los diagramas permiten identificar trabajos diferentes sin repetir marcos, sombras y etiquetas. |
| ¿Para qué sirve el acento? | Acción principal, selección y enlaces. Eliminar decoración que compita con esa jerarquía. Mantener el azul de la simulación del túnel por fidelidad al visor. |
| ¿La frase prueba algo? | Preferir el caso de la tubería, el control que se programó o el coste de memoria a adjetivos de nivel. Explicar los supuestos de un prototipo y el reparto de responsabilidades. |
| ¿El lector puede contrastar la decisión? | Abrir la escena, cambiar una señal, descargar el IFC, inspeccionar la prueba de regresión o recorrer el código del ejemplo. |

## Criterio para futuras revisiones

Leer los titulares seguidos y comprobar si cuentan una historia aunque se omitan los párrafos. Probar EN y ES con los textos reales, incluidos identificadores largos y caracteres acentuados. Verificar los seis vehículos y los cuatro ventiladores. Revisar el estado inicial, el estado activo y el foco. Comparar un móvil estrecho, una tableta y un escritorio. Al ampliar texto, controlar las etiquetas por separado del ancho del documento. En esta revisión una etiqueta desbordaba su globo sin desbordar la página. El test mide los rectángulos de texto y excluye la línea que une la etiqueta al vehículo.

Las pruebas de Playwright en WebKit sobre Windows ejercitan el motor. Siguen siendo útiles una lectura en iPhone con Safari, VoiceOver y tamaño de texto personalizado y una sesión con usuarios reales antes de sacar conclusiones sobre comprensión o contratación.
