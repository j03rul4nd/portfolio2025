# Referencias para la dirección de arte

Consulta del 2 de enero de 2027. Estos criterios sirven para discutir una propuesta visual. No constituyen una auditoría de la versión final ni datos sobre conversión.

## El hilo editorial

Una imagen de dos depósitos casi idénticos puede contar más sobre la integración de datos que una lista de tecnologías. El lector ve qué depósito recibe la señal, cuál sigue sin lectura y qué información falta para confiar en la escena. El pie aporta el contexto que el dibujo no puede dar por sí solo.

El archivo de trabajo aportado, `web-design-playbook.zip`, propone identificar la promesa en la primera pantalla, mostrar una prueba pronto y dar al lector una acción acorde con su interés. De sus referencias 01 a 04 y la lista 07 interesa especialmente comprobar el recorte en móvil. Aquí la prueba consiste en distinguir el vehículo y el destino, o el elemento y su propiedad. Si desaparecen al reducir la imagen, conviene cambiar el encuadre.

La documentación de IFC Viewer Online permite concretar ese criterio sin copiar la interfaz del producto.

- [Diseño editorial de las comunicaciones](https://github.com/j03rul4nd/ifc-viewer-online/blob/2b608e22f04abdef436d1a59b108cb12b5cb5118/docs/EMAIL_DESIGN.md). Una vista, un pie preciso y un enlace a la misma escena. Usar jerarquía tipográfica y espacio para separar piezas. Reservar las líneas de cota, ejes y escalas para dibujos donde expliquen algo.
- [Serie de Shanghái](https://github.com/j03rul4nd/ifc-viewer-online/blob/2b608e22f04abdef436d1a59b108cb12b5cb5118/docs/SHANGHAI_EDITORIAL_SEO.md). Identificar qué viene del IFC, qué procede de cartografía y qué se ha inferido. En Tokio importa distinguir la estación comunicada por el operador de la posición estimada del tren entre paradas.
- [Ventanas sobre una escena](https://github.com/j03rul4nd/ifc-viewer-online/blob/2b608e22f04abdef436d1a59b108cb12b5cb5118/docs/WINDOW_DESIGN.md) y [diálogos](https://github.com/j03rul4nd/ifc-viewer-online/blob/2b608e22f04abdef436d1a59b108cb12b5cb5118/docs/MODAL_DESIGN.md). Dimensionar los controles según el espacio útil de la figura. Al ampliar una imagen, probar el cierre con Escape y el regreso del foco al elemento de origen.

## Cuatro maneras de mostrar un oficio

| Referencia visitada | Observación | Criterio para Joel |
| --- | --- | --- |
| [Brittany Chiang](https://brittanychiang.com/) | La experiencia sitúa cada contribución en una empresa y un periodo. | Permitir que quien contrata distinga la responsabilidad de Joel del alcance del equipo sin abrir otra pestaña. |
| [Emil Kowalski](https://emilkowal.ski/) | Los productos y sus relatos de construcción se encuentran juntos. | Junto al visor, enlazar el caso de la tubería y la prueba de regresión para quien quiera evaluar el código. |
| [Bartosz Ciechanowski, Mechanical Watch](https://ciechanow.ski/mechanical-watch/) | El lector puede investigar un mecanismo cambiando el punto de vista y viendo el interior. | En el túnel, dar una razón para tocar el control. Distinguir la potencia nominal del ventilador de su estado simulado. |
| [Bruno Simon](https://bruno-simon.com/) | Explorar el mundo tridimensional demuestra la especialidad del autor. | Dar acceso directo a la escena 3D y conservar rutas sencillas para leer la trayectoria o escribir a Joel. |

El equipo de [Linear](https://linear.app/now/behind-the-latest-design-refresh) explica cómo redujo el peso de navegación y separadores sin sacrificar información. Las [pautas de Vercel](https://vercel.com/design/guidelines) aportan pruebas prácticas de foco, teclado y movimiento reducido. La combinación sugiere un índice compacto, con más espacio para el caso que necesita una comparación visual. Una serie de tarjetas iguales tiene sentido cuando las opciones son equivalentes.

## Tipografía y color

En la revisión de producción de 2025, el nombre se lee en la cabecera y un titular sans abre el recorrido sobre una escena tridimensional. De esa composición se recuperan la firma, el contraste y la acción principal. La versión intermedia de Instrument Serif comprimía demasiado los titulares y cambiaba de color palabras sin función interactiva. La sustituimos por [IBM Plex Sans](https://www.ibm.com/plex/), siguiendo la distinción de [Carbon entre escalas de titular y lectura](https://carbondesignsystem.com/elements/typography/overview/). Pesos 595 en el H1 de portada, 565 en los títulos interiores y 640 en la firma. [Inter](https://rsms.me/inter/) ofrece buena altura de minúsculas y cifras tabulares para comparar valores. En las guías, partir de un cuerpo efectivo de 16 px o más y una columna de unas 60–70 letras y espacios por línea en escritorio. Revisar también el español, las tildes y los identificadores largos con las fuentes de sustitución. Son objetivos de lectura inspirados en [USWDS](https://designsystem.digital.gov/components/typography/), sujetos al contenido y al ancho disponible.

El [uso de color por función de USWDS](https://designsystem.digital.gov/design-tokens/color/overview/) permite evaluar la paleta con una pregunta concreta. Si el lector ve un acento, ¿distingue si es una acción o una anotación? Enlaces subrayados y estados acompañados de texto reducen la dependencia del tono.

La guía de color de IFC Viewer Online, `docs/COLOR_SYSTEM.md` del checkout local, distingue lienzo, superficie, tinta, acciones y estados. Adaptamos los neutros y usamos cobre para los controles y las señales del modelo. Los enlaces en prosa llevan subrayado. La cámara responde a un gesto, el menú anuncia su estado y los enlaces mantienen el encuadre de la imagen al pasar el cursor.

Contraste por luminancia relativa sRGB sobre papel uniforme `#f7f7f4` y grafito `#141513`, según [WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Son pares planos.

| Uso | Claro | Contraste | Oscuro | Contraste |
| --- | --- | --- | --- | --- |
| Tinta | `#191a18` | 16,27 | `#f5f5f0` | 16,75 |
| Secundario | `#494c48` | 8,12 | `#c1c4bd` | 10,38 |
| Acento | `#a2360b` | 6,38 | `#ff925e` | 8,31 |
| Separador | `#c8cbc5` | 1,53 | `#41443f` | 1,85 |

El último tono es demasiado tenue para identificar por sí solo un control o el foco. Las señales visuales necesarias para reconocer el control o su estado requieren al menos 3 a 1 frente al color adyacente. Revisar cada combinación real con [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) y [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
