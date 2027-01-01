import { type Case, translator, route } from './site'

export function previous(es: boolean): Case[] {
  const t = translator(es)
  return [
    {
      id: 'bim',
      path: '/CasesStudy/gisizebim/',
      company: 'Becolve Digital · 2024–2025',
      title: 'GISize BIM',
      h1: t('Finding one component in a large BIM model', 'Encontrar una pieza en un modelo BIM de gran tamaño'),
      intro: t(
        'An operator knows which valve to inspect. On screen, it sits behind a wall and three runs of pipe. How do you get from its name to a clear view of the connections?',
        'Un operador sabe qué válvula quiere revisar. En pantalla, un muro y tres tuberías le impiden verla. ¿Cómo pasar del nombre de la válvula a una vista clara de sus conexiones?'
      ),
      role: t('Lead frontend developer', 'Responsable de frontend'),
      contribution: t(
        'I led frontend work on the move to the browser. I built the visibility controls in the model tree and worked with the design team on a shared set of CSS variables so we could adjust the interface across components.',
        'Lideré el desarrollo del frontend en la migración al navegador. Implementé los controles de visibilidad del árbol del modelo y trabajé con el equipo de diseño en un sistema de variables CSS para ajustar la interfaz en varios componentes a la vez.'
      ),
      question: t('Which geometry should the browser draw?', '¿Qué geometría tiene que dibujar el navegador?'),
      decision: t(
        'I used Three.js to skip geometry outside the camera’s view. Inside that view, the operator makes the call. They can hide a wall from the tree and keep the adjacent pipes visible for context.',
        'Con Three.js descarté del renderizado la geometría que quedaba fuera del campo de la cámara. Dentro de ese campo decide el operador. Desde el árbol puede ocultar un muro y conservar a la vista las tuberías cercanas.'
      ),
      limit: t(
        'Skipping a draw call saves rendering work. The model can still occupy memory. I would test navigation and memory separately on the hardware operators actually use.',
        'Evitar dibujar una pieza ahorra trabajo de renderizado, aunque la pieza puede seguir ocupando memoria. Evaluaría la navegación y el uso de memoria por separado en los equipos de los operadores.'
      ),
      art: 'building',
      action: t('Explore the GISize BIM module', 'Ver el módulo GISize BIM en inglés'),
      href: 'https://www.gisize.com/bim-integration-module/',
      next: '/projects/ifc-viewer-online/',
    },
    {
      id: 'maps',
      path: '/CasesStudy/gisizemaps/',
      company: 'Becolve Digital · 2024',
      title: 'GISize Maps',
      h1: t('Putting an industrial alarm on the map', 'Situar una alarma industrial en el mapa'),
      intro: t(
        'A pump raises an alarm. The tag tells the operator which pump changed state. To send someone out, they also need to know where it sits in the network.',
        'Salta una alarma en una bomba. El identificador permite saber qué equipo ha cambiado de estado. Para enviar a un técnico también hay que localizarlo en la red.'
      ),
      role: t('Lead frontend developer', 'Responsable de frontend'),
      contribution: t(
        'I led the frontend work to bring the map from AVEVA’s Operations Management Interface (OMI) to web browsers. I wrote step-by-step guides for integrators and operators and put them inside the interface, alongside parameter explanations and troubleshooting advice.',
        'Lideré el desarrollo del frontend para llevar el mapa de la interfaz de operaciones de AVEVA (OMI) al navegador. Escribí guías paso a paso para integradores y operadores y las incorporé a la interfaz, con explicaciones de los parámetros y soluciones a problemas frecuentes.'
      ),
      question: t('What should change when a reading arrives?', '¿Qué debería cambiar cuando llega una lectura?'),
      decision: t(
        'I integrated WMS map layers with Leaflet. The map provides the geography. Industrial graphics represent the equipment, so a change in pump status can appear in place while the operator keeps the surrounding network in view.',
        'Integré capas cartográficas WMS con Leaflet. El mapa aporta el contexto geográfico y los gráficos industriales representan los equipos. Así, el operador puede ver cómo cambia el estado de la bomba sin perder de vista el resto de la red.'
      ),
      limit: t(
        'A marker can look convincing even if it points to the wrong pump. Before handover, I would check the asset identifier and coordinates together with the team that maintains the network.',
        'Un marcador puede parecer correcto y señalar otra bomba. Antes de entregar el mapa, comprobaría el identificador y las coordenadas de cada activo con el equipo que mantiene la red.'
      ),
      art: 'map',
      action: t('Explore the GISize geospatial module', 'Ver el módulo geoespacial de GISize en inglés'),
      href: 'https://www.gisize.com/geospatial-module/',
      next: '/projects/ingreen/',
    },
    {
      id: 'schedule',
      path: '/CasesStudy/gisizescheduler/',
      company: 'Becolve Digital · 2023–2025',
      title: 'GISize Scheduler & Sequencer',
      h1: t('When a shift changes, what happens to the sequence?', '¿Qué ocurre con la secuencia al cambiar de turno?'),
      intro: t(
        'Imagine a team moving a recurring inspection to a later shift for a holiday. They need to change the start time while keeping every step in the same order.',
        'Imagina que, por un festivo, el equipo traslada una inspección periódica al turno de tarde. Necesita cambiar la hora de inicio y mantener el orden de todos los pasos.'
      ),
      role: t('Frontend developer and UI/UX designer', 'Desarrollador frontend y diseñador de interfaces'),
      contribution: t(
        'I redesigned the scheduling interface and implemented calendar features in the web portal. The team’s module let operators define recurring plans and start a sequence from a calendar event, a trigger or a manual request.',
        'Rediseñé la interfaz de planificación e implementé funciones de calendario en el portal web. El módulo del equipo permitía definir planes periódicos e iniciar una secuencia desde el calendario, mediante una señal o a petición del operador.'
      ),
      question: t('Which part of the plan needs to change?', '¿Qué parte del plan hay que modificar?'),
      decision: t(
        'The calendar sets the start time. The sequence defines what follows. In the inspection example, recording the reading still comes before reviewing it, even when the calendar moves the inspection by several hours.',
        'El calendario fija el inicio. La secuencia determina qué viene después. En el ejemplo de la inspección, primero hay que registrar la lectura para poder revisarla, aunque el calendario retrase la inspección varias horas.'
      ),
      limit: t(
        'A scheduled start tells you when work is due. To show that the inspection actually finished, the interface would need confirmation from the system executing the steps.',
        'La hora programada indica cuándo está prevista la tarea. Para mostrar que la inspección ha terminado, la interfaz necesitaría la confirmación del sistema que ejecuta los pasos.'
      ),
      art: 'scheduler',
      action: t('See how GISize schedules operations', 'Ver el planificador de GISize en inglés'),
      href: 'https://www.gisize.com/scheduler-sequencer-module/',
      next: '/CasesStudy/gisizemaps/',
    },
    {
      id: 'zent',
      path: '/CasesStudy/zentcore/',
      company: 'Zentinel MDS · 2023',
      title: 'ZentCore',
      h1: t('From an MQTT message to a machine’s history', 'De un mensaje MQTT al historial de una máquina'),
      intro: t(
        'A technician sees a pressure reading on a dashboard. Has it been climbing all shift, or did it just jump? To answer that, the team needs a history of readings from the same sensor.',
        'Un técnico consulta la presión en un panel. ¿Lleva todo el turno subiendo o acaba de dar un salto? Para responder necesita el historial de lecturas del mismo sensor.'
      ),
      role: t('Full-stack developer', 'Desarrollador full stack'),
      contribution: t(
        'I built the web interface for configuring data channels and worked on the path from an MQTT message to a Grafana chart. Our team used sensors to collect signals from industrial machinery while it kept running.',
        'Desarrollé la interfaz web para configurar canales de datos y trabajé en el recorrido del mensaje MQTT hasta la gráfica de Grafana. El equipo usó sensores para captar señales de las máquinas mientras seguían en marcha.'
      ),
      question: t('How do you keep a reading tied to its source?', '¿Cómo mantener el vínculo entre la lectura y su origen?'),
      decision: t(
        'I used InfluxDB for time series and PostgreSQL for relational data. Grafana could plot readings for one channel over a shift. Keeping the two stores in sync meant paying close attention to channel identifiers.',
        'Usé InfluxDB para las series temporales y PostgreSQL para los datos relacionales. Grafana permitía ver la evolución de un canal a lo largo del turno. Para mantener la coherencia entre las dos bases de datos, había que cuidar los identificadores de cada canal.'
      ),
      limit: t(
        'A flat line could mean steady pressure or a sensor that stopped reporting. In the linked example, you can see how I handle a reading that has gone stale.',
        'Una línea plana puede indicar presión estable o un sensor que ha dejado de enviar datos. En el ejemplo enlazado puedes ver cómo trato una lectura que ha perdido vigencia.'
      ),
      art: 'signal',
      action: t('Follow a simulated MQTT reading in Three.js', 'Seguir una lectura MQTT simulada en Three.js'),
      href: route(es, '/blog/mqtt-threejs/'),
      next: '/projects/ingreen/',
    },
  ]
}
