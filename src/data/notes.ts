import { type Illustration, translator, route, github } from './site'

export type Note = {
  slug: string
  title: string
  intro: string
  art: Illustration
  sections: [string, string][]
  href: string
  action: string
  next: string
}

export function notes(es: boolean): Note[] {
  const t = translator(es)
  return [
    {
      slug: 'terrain3dmap',
      title: t('Drawing the ridges of Niseko in Three.js', 'El relieve de Niseko en Three.js'),
      intro: t(
        'I built a terrain viewer for a ski trip to Niseko, Japan. Exaggerating the height brought out small valleys and made every slope look steeper.',
        'Creé un visor de terreno al preparar un viaje de esquí a Niseko. Al exagerar la altura se distinguían mejor los valles y aumentaba la pendiente aparente.'
      ),
      art: 'terrain',
      sections: [
        [
          t('A mountain starts as a plane', 'De un plano a una montaña'),
          t(
            'In Three.js I divided a plane into a grid and laid a texture over it. My vertex shader reads the red channel at each point. A sample of 0.5, multiplied by a displacement scale of 3, lifts that vertex 1.5 scene units above the plane.',
            'En Three.js dividí un plano en una cuadrícula y le apliqué una textura. El shader de vértices lee el canal rojo en cada punto. Si la muestra vale 0,5 y la escala de desplazamiento es 3, ese vértice se eleva 1,5 unidades sobre el plano.'
          )
        ],
        [
          t('Try the same view at two scales', 'La misma ladera a dos escalas'),
          t(
            'Keep the camera still and move Displacement Scale from 3 to 6. The rise between two points doubles while the horizontal distance stays fixed. I use that setting to read the shape of the terrain. Measuring a slope would require elevation data and a common unit for all three axes.',
            'Deja la cámara quieta y sube Displacement Scale de 3 a 6. El desnivel entre dos puntos se duplica y la distancia horizontal sigue igual. Ese ajuste me sirve para explorar las formas del terreno. Para medir una pendiente necesitaría las cotas y una misma unidad en los tres ejes.'
          )
        ]
      ],
      href: github + '/create3dterrainmaps',
      action: t('Explore the terrain viewer on GitHub', 'Ver el visor de terreno en GitHub'),
      next: '/blog/mqtt-threejs/'
    },
    {
      slug: 'pbr-editor',
      title: t('Reading a PBR material by its reflection', 'Lo que revela un reflejo en un material PBR'),
      intro: t(
        'Under the same light, one sphere reflects a crisp rectangle. On the other its edges dissolve. That’s how I judge roughness in my Three.js editor.',
        'Con la misma luz, una esfera refleja un rectángulo nítido. En la otra se difuminan los bordes. Así ajusto la rugosidad en mi editor de Three.js.'
      ),
      art: 'pbr',
      sections: [
        [
          t('Hold the light still', 'Mantén fija la iluminación'),
          t(
            'Choose the metal texture, stop the rotation and pick a reflection you can recognise. Increase roughness without touching metalness. Watch the highlight spread. If the surface barely changes, look at the roughness map. Three.js multiplies the slider value by the green channel of that texture.',
            'Elige la textura de metal, detén el giro y busca un reflejo fácil de reconocer. Sube la rugosidad sin tocar la metalicidad. El brillo se extiende por la superficie. Si apenas ves diferencia, revisa el mapa de rugosidad. Three.js multiplica el valor del control por el canal verde de esa textura.'
          )
        ],
        [
          t('A ridge seen edge-on', 'El relieve visto de perfil'),
          t(
            'Now follow one raised strip of metal to the edge of the object. A normal map can make the strip catch the light while the outline stays smooth. To put the ridge in the silhouette, I need displacement and enough vertices along that edge to hold the shape.',
            'Sigue ahora una de las estrías del metal hasta el borde del objeto. Con un mapa de normales, la estría puede captar la luz y dejar el contorno liso. Para que sobresalga también de perfil necesito desplazar la geometría y tener suficientes vértices en el borde.'
          )
        ]
      ],
      href: github + '/EditorPBR',
      action: t('Read the PBR editor source', 'Ver el código del editor PBR'),
      next: '/projects/ifc-viewer-online/'
    },
    {
      slug: 'qrlinker',
      title: t('A phone test for a 3D QR code', 'Probar con el móvil un QR en 3D'),
      intro: t(
        'Putting a QR code on a spinning object in Three.js was fun. Holding up a phone and waiting for the code to come round again is less fun.',
        'Hacer girar un QR en Three.js tiene su gracia. Esperar con el móvil en alto a que el código vuelva a quedar de frente tiene bastante menos.'
      ),
      art: 'qr',
      sections: [
        [
          t('Keep the original image handy', 'Ten a mano la imagen original'),
          t(
            'I generate the flat code from a URL and use it as the texture. Scan that image first. Then scan the stationary object head-on, move to one side and finally start the animation. Keep the phone at the same distance. The first failed scan tells you which change to investigate.',
            'Genero el QR a partir de una URL y uso la imagen como textura. Escanea primero esa imagen. Prueba después con el objeto quieto y de frente, luego desde un lado y por último en movimiento. Mantén la distancia al móvil. El primer fallo te da una pista de qué ajuste revisar.'
          )
        ],
        [
          t('Leave room around the code', 'Deja espacio alrededor del código'),
          t(
            'One module is the width of a single small square. Leave four modules clear on every side, including where the texture meets the edge of the object. For an exhibition screen, I’d keep a still code visible and give visitors a short address they can type.',
            'Un módulo equivale al ancho de uno de los cuadrados pequeños. Deja cuatro módulos libres por cada lado, también donde la textura llega al borde del objeto. En la pantalla de una feria mantendría un código fijo a la vista y ofrecería una dirección corta que se pueda teclear.'
          )
        ]
      ],
      href: github + '/QRLinker',
      action: t('Explore QRLinker on GitHub', 'Ver QRLinker en GitHub'),
      next: '/impact/'
    },
    {
      slug: 'first-post',
      title: t('The phone call at shift change', 'La llamada del cambio de turno'),
      intro: t(
        'If a supervisor asked for a chart of pump alarms, I’d sit in on a handover first. I’m interested in the moment someone reaches for the phone.',
        'Si me pidieran una gráfica de alarmas de las bombas, antes asistiría a un relevo. Me interesa el momento en que alguien descuelga el teléfono.'
      ),
      art: 'signal',
      sections: [
        [
          t('The alarm is already on screen', 'La alarma ya está en pantalla'),
          t(
            'In this example, the incoming shift can see when P-07 went into alarm. They call the previous shift to find out whether anyone has gone to inspect it. I’d want to hear the answer. A name, a dispatch time and a promise to call back each suggest a different change to the screen.',
            'En este ejemplo, el turno entrante ya ve a qué hora saltó la alarma de la P-07. Llaman a sus compañeros para saber si alguien ha salido a revisarla. Escucharía con atención la respuesta. Un nombre, una hora de salida o un «te aviso cuando vuelva» sugieren cambios distintos en la pantalla.'
          )
        ],
        [
          t('A sketch for the next handover', 'Un boceto para el siguiente relevo'),
          t(
            'If the missing detail is who took the job, I’d add a name and a last update time to a copy of the alarm list. I’d leave one job unassigned and ask the team to run the handover again. The test is whether they spot the pump still waiting for a visit.',
            'Si falta saber quién se ha hecho cargo, añadiría un nombre y la hora de la última actualización a una copia de la lista de alarmas. Dejaría una tarea sin asignar y pediría al equipo que repitiera el relevo. Me fijaría en si detectan qué bomba sigue pendiente de visita.'
          )
        ]
      ],
      href: route(es, '/impact/'),
      action: t('See a product decision in practice', 'Ver una decisión de producto en la práctica'),
      next: '/blog/mqtt-threejs/'
    },
    {
      slug: 'markdown-style-guide',
      title: t('An MCP tool for drafting a work order', 'Una herramienta MCP para preparar órdenes de trabajo'),
      intro: t(
        '“Check pump P-17 tomorrow morning.” Two sites have a P-17. I’d want a Model Context Protocol (MCP) tool to catch that before booking a crew.',
        '«Revisad mañana la bomba P-17». Dos plantas tienen una P-17. Una herramienta de Model Context Protocol (MCP) puede aclararlo antes de asignar la tarea.'
      ),
      art: 'scheduler',
      sections: [
        [
          t('Put the site in the draft', 'La planta debe figurar en el borrador'),
          t(
            'I’d make the site a required field alongside the asset ID and the proposed time window. Once the planner chooses a site, the tool can return a draft showing the exact pump, the local date and the time zone. The crew’s calendar stays untouched.',
            'La planta sería un campo obligatorio junto con el identificador del equipo y la franja horaria. Al elegir la planta, la herramienta devolvería un borrador con la bomba, la fecha local y la zona horaria. La agenda de la cuadrilla seguiría intacta.'
          )
        ],
        [
          t('Book the crew twice in a test', 'Una prueba con dos reservas a la misma hora'),
          t(
            'Confirmation would be a separate action. To test it, open a draft and assign the crew to another job in the same time slot before approving it. The server should catch the conflict when it tries to reserve the slot and send the draft back to the planner.',
            'Reservaría una segunda acción para confirmar la orden. Para probarla, abre el borrador y asigna la cuadrilla a otra tarea en esa misma franja antes de aprobarlo. Al intentar reservar la hora, el servidor debería detectar el conflicto y devolver el borrador a quien planifica el trabajo.'
          )
        ]
      ],
      href: 'https://modelcontextprotocol.io/specification/2025-11-25/server/tools',
      action: t('Read the MCP tools specification', 'Consultar la especificación de herramientas MCP en inglés'),
      next: '/impact/'
    },
    {
      slug: 'third-post',
      title: t('The cost of a weekly equipment report', 'Lo que cuesta un informe semanal de equipos'),
      intro: t(
        'A script can draft a report in seconds. The expensive part may be the Friday afternoon a maintenance lead spends tracking down missing readings.',
        'Un script prepara el borrador en segundos. Lo caro puede ser la tarde del viernes que dedica el responsable de mantenimiento a buscar los datos que faltan.'
      ),
      art: 'signal',
      sections: [
        [
          t('Stop the clock at approval', 'Para el reloj al aprobar el informe'),
          t(
            'I’d pick a past week and give both methods the same readings, gaps and all. For each report I’d count the time spent preparing it, checking the figures and resolving discrepancies. A reviewer should apply the same acceptance criteria to both versions.',
            'Elegiría una semana ya cerrada y usaría los mismos datos, con sus lagunas, para preparar el informe a mano y con el script. Contaría el tiempo de elaboración, revisión de cifras y resolución de discrepancias. Aplicaría el mismo criterio para aprobar ambas versiones.'
          )
        ],
        [
          t('The quiet weeks count too', 'El soporte también se paga en semanas tranquilas'),
          t(
            'Take the saving per approved report, after review and running costs, and multiply it by the number the team actually issues each month. That gives you a monthly budget for support and recovering the initial investment. If it falls short, I’d find out why readings go missing before automating the report.',
            'Multiplica el ahorro por informe aprobado, descontando la revisión y el coste de ejecución, por los informes que el equipo emite al mes. Ese es el margen para pagar el soporte y recuperar la inversión inicial. Si se queda corto, empezaría por investigar por qué faltan lecturas.'
          )
        ]
      ],
      href: route(es, '/impact/'),
      action: t('Explore an engineering trade-off', 'Ver cómo evalúo una decisión técnica'),
      next: '/projects/ifc-viewer-online/'
    }
  ]
}
