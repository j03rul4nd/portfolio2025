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
      title: t('How steep is that ridge in Three.js?', '¿Qué pendiente tiene esa cresta en Three.js?'),
      intro: t(
        'A ski trip to Niseko led me to build a 3D terrain viewer. One setting can make the same hillside look twice as steep.',
        'Al preparar un viaje de esquí a Niseko, creé un visor de terreno 3D. Un solo ajuste puede hacer que una ladera parezca el doble de empinada.'
      ),
      art: 'terrain',
      sections: [
        [
          t('Start with a flat grid', 'El punto de partida es una cuadrícula plana'),
          t(
            'I wanted to see how the ridges around Niseko fit together. I divided a plane into a grid in Three.js. For each vertex, the shader samples the red channel of a texture, multiplies it by a scale factor and moves the vertex along its normal.',
            'Quería entender cómo se enlazan las crestas de Niseko. Dividí un plano en una cuadrícula en Three.js. Para cada vértice, el shader lee el canal rojo de una textura, lo multiplica por un factor de escala y desplaza el vértice en la dirección de su normal.'
          )
        ],
        [
          t('Keep the camera still', 'Deja la cámara quieta'),
          t(
            'Double the displacement scale and the vertical difference between two points doubles. Their horizontal separation stays fixed. That makes a shallow valley easier to spot. To measure a slope, I’d first need to decode the source elevations and put all three axes in the same units.',
            'Si duplicas la escala de desplazamiento, se duplica el desnivel entre dos puntos. La distancia horizontal sigue igual. Así se distingue mejor un valle poco profundo. Para medir una pendiente, primero tendría que decodificar las cotas originales y expresar los tres ejes en las mismas unidades.'
          )
        ]
      ],
      href: github + '/create3dterrainmaps',
      action: t('Explore the terrain viewer on GitHub', 'Ver el visor de terreno en GitHub'),
      next: '/blog/mqtt-threejs/'
    },
    {
      slug: 'pbr-editor',
      title: t('What makes a PBR material look rough?', '¿Qué hace que un material PBR parezca rugoso?'),
      intro: t(
        'I built a Three.js material editor to preview textures. Here’s how I separate the effects of roughness, normal maps and displacement.',
        'Creé un editor de materiales en Three.js para probar texturas. Así distingo el efecto de la rugosidad, el mapa de normales y el desplazamiento.'
      ),
      art: 'pbr',
      sections: [
        [
          t('Follow one reflection', 'Sigue un reflejo'),
          t(
            'Start with the metal panel in the editor. Pick a bright reflection, keep the camera and lighting fixed, then increase roughness. Watch the highlight spread across the surface. The metalness setting can stay exactly where it is.',
            'Empieza con la chapa metálica del editor. Elige un reflejo intenso, mantén fijas la cámara y la iluminación y aumenta la rugosidad. Fíjate en cómo se extiende el brillo por la superficie. Puedes dejar la metalicidad tal como está.'
          )
        ],
        [
          t('Check the silhouette', 'Mira el contorno'),
          t(
            'Turn the panel until you can see its edge. A normal map changes how light falls across the ridges. Displacement moves vertices and can change the outline itself. If a ridge disappears at the edge, check whether the mesh has enough vertices to describe it before reaching for a larger texture.',
            'Gira la chapa hasta ver el canto. El mapa de normales cambia la iluminación de las estrías. El desplazamiento mueve los vértices y puede modificar el contorno. Si una estría desaparece en el borde, comprueba si la malla tiene vértices suficientes para dibujarla antes de cargar una textura de mayor resolución.'
          )
        ]
      ],
      href: github + '/EditorPBR',
      action: t('Read the PBR editor source', 'Ver el código del editor PBR'),
      next: '/projects/ifc-viewer-online/'
    },
    {
      slug: 'qrlinker',
      title: t('Can you scan a QR code in 3D?', '¿Se puede escanear un código QR en 3D?'),
      intro: t(
        'In QRLinker I turned a QR code into a Three.js texture. The useful test starts when someone points a phone at the result.',
        'En QRLinker convertí un código QR en una textura de Three.js. La prueba decisiva empieza cuando alguien apunta al resultado con el móvil.'
      ),
      art: 'qr',
      sections: [
        [
          t('One URL, two views', 'Una URL, dos vistas'),
          t(
            'QRLinker generates an image from a URL and loads it as a texture in a 3D scene. The flat image gives me a reference. If a phone reads that image but struggles with the 3D version, I can isolate the effect of the viewing angle or the animation.',
            'QRLinker genera una imagen a partir de una URL y la carga como textura en una escena 3D. La imagen plana me sirve de referencia. Si el móvil la lee bien y falla con la versión 3D, puedo aislar el efecto del ángulo de visión o del movimiento.'
          )
        ],
        [
          t('Test at the final size', 'Prueba el tamaño definitivo'),
          t(
            'For a sign at an exhibition, I’d print the code at its intended size, leave a clear margin and scan it from where visitors will stand. I’d check the full destination, including the path. On a screen I’d also keep a still version and a clickable link within reach.',
            'Para un cartel de feria, imprimiría el código a tamaño real, dejaría un margen libre y lo escanearía desde donde se situarán los visitantes. Comprobaría la dirección completa, incluida la ruta. En una pantalla dejaría también a mano una versión estática y un enlace directo.'
          )
        ]
      ],
      href: github + '/QRLinker',
      action: t('Explore QRLinker on GitHub', 'Ver QRLinker en GitHub'),
      next: '/impact/'
    },
    {
      slug: 'first-post',
      title: t('Before building a new dashboard', 'Antes de crear otro panel de control'),
      intro: t(
        'A request for a dashboard can hide a handover problem. I’d start product discovery by asking someone to walk me through their last shift.',
        'Una petición de otro panel puede esconder un problema de relevo. Para definir el producto, empezaría por reconstruir el último cambio de turno.'
      ),
      art: 'signal',
      sections: [
        [
          t('Ask for the last example', 'Pide el último ejemplo'),
          t(
            'Imagine a supervisor asking for a chart of pump alarms. I’d ask which alarm came up at the last handover, what the incoming team needed to know and where they looked. If they already had the alarm history open, I’d ask what made them pick up the phone.',
            'Imagina que un supervisor pide una gráfica de alarmas de las bombas. Le preguntaría qué alarma salió en el último relevo, qué necesitaba saber el turno entrante y dónde lo buscó. Si ya tenían abierto el historial, ¿qué les hizo levantar el teléfono?'
          )
        ],
        [
          t('Give the team a decision to test', 'Pon a prueba una decisión concreta'),
          t(
            'Suppose the call was about who had taken the job. I’d sketch the name of the person handling the alarm and the time of their last update beside it. Then I’d replay the handover with the team. Can the next shift tell which alarms still need someone to take responsibility?',
            'Supongamos que llamaron para averiguar quién se había hecho cargo. En un boceto, pondría junto a cada alarma el nombre del responsable y la hora de su última actualización. Repetiría el relevo con el equipo. ¿Puede el turno entrante distinguir qué alarmas siguen sin asignar?'
          )
        ]
      ],
      href: route(es, '/impact/'),
      action: t('See a product decision in practice', 'Ver una decisión de producto en la práctica'),
      next: '/blog/mqtt-threejs/'
    },
    {
      slug: 'markdown-style-guide',
      title: t('Where should an MCP tool stop?', '¿Hasta dónde debe llegar una herramienta MCP?'),
      intro: t(
        'A maintenance request is a useful way to design a Model Context Protocol tool. Drafting a work order and assigning a crew have different consequences.',
        'Al diseñar una herramienta de Model Context Protocol para mantenimiento, ¿cuándo debería pedir confirmación antes de asignar una cuadrilla?'
      ),
      art: 'scheduler',
      sections: [
        [
          t('Make the first call a draft', 'La primera llamada prepara un borrador'),
          t(
            'Take a request to inspect pump P-17 tomorrow morning. I’d define a draft tool that takes the site, asset ID and proposed time window. Its response would show the exact pump, local date and time zone. If the site is missing, the assistant can ask for it before anyone gets a job.',
            'Imagina que alguien pide revisar la bomba P-17 mañana por la mañana. Diseñaría una herramienta que reciba la planta, el identificador del equipo y la franja propuesta. El borrador mostraría la bomba concreta, la fecha local y la zona horaria. Si falta la planta, el asistente puede preguntarla antes de asignar el trabajo.'
          )
        ],
        [
          t('What if the schedule changes?', '¿Y si cambia el calendario?'),
          t(
            'I’d use a separate action to confirm the reviewed draft. Test it by booking the same crew elsewhere between preview and confirmation. The server should flag the conflict and return the draft for review. A valid tool input can still describe an impossible schedule.',
            'Usaría otra acción para confirmar el borrador revisado. Para probarla, asignaría la cuadrilla a otra tarea entre la vista previa y la confirmación. El servidor debería señalar el conflicto y devolver el borrador para revisión. Una petición bien formada puede proponer un horario imposible.'
          )
        ]
      ],
      href: 'https://modelcontextprotocol.io/specification/2025-11-25/server/tools',
      action: t('Read the MCP tools specification', 'Consultar la especificación de herramientas MCP en inglés'),
      next: '/impact/'
    },
    {
      slug: 'third-post',
      title: t('What does an integration cost to keep?', '¿Cuánto cuesta mantener una integración?'),
      intro: t(
        'Before committing to an AI integration, I’d compare a recurring task with and without it, including setup, corrections and support.',
        'Antes de invertir en una integración con IA, compararía una tarea recurrente con y sin ella, contando la configuración, las correcciones y el soporte.'
      ),
      art: 'signal',
      sections: [
        [
          t('Count completed reports', 'Cuenta los informes terminados'),
          t(
            'Consider an assistant that drafts a weekly equipment report. Time the current process from opening the data to approving the report. Repeat with the assistant on a comparable week. Include the time spent checking values, fixing omissions and following up on missing readings.',
            'Piensa en un asistente que prepara el informe semanal de equipos. Mide el proceso actual desde la consulta de los datos hasta la aprobación. Repite la prueba con el asistente en una semana comparable. Incluye el tiempo de revisar cifras, corregir omisiones y localizar las lecturas que faltan.'
          )
        ],
        [
          t('Find the break-even point', 'Calcula el umbral de rentabilidad'),
          t(
            'Subtract the cost of each assisted report from the cost of doing it manually, including review time in both. If there’s a saving, add monthly support costs to one month’s share of setup costs. Divide that sum by the saving per report. Would the team use enough reports each month to cover the cost?',
            'Resta al coste de cada informe manual el del informe asistido, incluida la revisión en ambos. Si hay ahorro, suma el soporte mensual y la parte de la puesta en marcha que corresponde a ese mes. Divide esa suma por el ahorro por informe y compara el volumen necesario con la demanda real antes de ampliar el piloto.'
          )
        ]
      ],
      href: route(es, '/impact/'),
      action: t('Explore an engineering trade-off', 'Ver cómo evalúo una decisión técnica'),
      next: '/projects/ifc-viewer-online/'
    }
  ]
}
