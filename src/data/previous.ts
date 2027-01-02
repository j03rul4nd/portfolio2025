import { type Case, translator, route } from './site'

export function previous(es: boolean): Case[] {
  const t = translator(es)
  return [
    {
      id: 'bim',
      path: '/CasesStudy/gisizebim/',
      company: 'Becolve Digital · 2024–2025',
      title: 'GISize BIM',
      h1: t('The valve behind the wall', 'La válvula que queda detrás del muro'),
      intro: t(
        'Isolate a valve in a BIM model and the pipes you need to trace disappear. Sometimes the most useful control is the one that hides just the wall.',
        'Al aislar una válvula en un modelo BIM, desaparecen las tuberías que querías seguir. A veces basta con poder ocultar el muro.'
      ),
      role: t('Lead frontend developer', 'Responsable de frontend'),
      contribution: t(
        'I led frontend development as we brought GISize BIM to the browser. I built the controls for showing and hiding elements in the model tree. Working with the design team, I used shared CSS variables so a single adjustment could carry across the interface.',
        'Dirigí el desarrollo del frontend durante la migración de GISize BIM a la web. Incorporé al árbol del modelo los controles para mostrar y ocultar elementos. Con el equipo de diseño adopté variables CSS compartidas para aplicar un mismo ajuste en toda la interfaz.'
      ),
      question: t('What the camera can decide', 'Lo que puede decidir la cámara'),
      decision: t(
        'I used Three.js to skip geometry outside the camera’s field of view. The wall in this example is squarely in frame. Only the person inspecting the valve knows it’s in the way. That’s where the tree earns its screen space.',
        'Usé Three.js para descartar la geometría que quedaba fuera del campo de visión. El muro del ejemplo está justo delante de la cámara. Solo quien revisa la válvula sabe que estorba. Para eso merece la pena reservarle espacio al árbol.'
      ),
      limit: t(
        'Hidden geometry can still occupy memory. On a workstation with little to spare, I’d measure peak memory while loading the model as well as frame times while moving through it.',
        'La geometría oculta puede seguir en memoria. En un equipo con pocos recursos mediría tanto el pico de memoria al abrir el modelo como el tiempo que tarda en dibujar cada fotograma al recorrerlo.'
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
      h1: t('A pump alarm on the far bank', 'Una alarma al otro lado del río'),
      intro: t(
        'In this example, the alarm list tells a dispatcher that pump P-07 needs attention. The map shows the crew where to cross the river to reach it.',
        'En este ejemplo, la alarma identifica la bomba P-07. Al técnico que sale a revisarla, el plano le indica por dónde cruzar el río.'
      ),
      role: t('Lead frontend developer', 'Responsable de frontend'),
      contribution: t(
        'I led frontend development as we extended GISize Maps from AVEVA’s Operations Management Interface (OMI) to the web. I also wrote the guides for integrators and operators. They could look up a parameter or troubleshoot a configuration from inside the application.',
        'Me encargué del frontend cuando ampliamos GISize Maps para que funcionara tanto en la interfaz de operaciones de AVEVA (OMI) como en la web. También escribí las guías para integradores y operadores. Podían consultar un parámetro o resolver dudas de configuración desde la propia aplicación.'
      ),
      question: t('The map stays put as the alarm changes', 'El plano permanece, la alarma cambia'),
      decision: t(
        'I used Leaflet to bring in map layers over WMS. We drew the equipment as industrial graphics on top. That lets the pump symbol change as an alarm comes in while the operator keeps the same view of the network.',
        'Con Leaflet integré capas de cartografía servidas por WMS. Encima situamos los símbolos de los equipos. Al llegar la alarma cambia el símbolo de la bomba y el operador conserva la misma vista de la red.'
      ),
      limit: t(
        'Swap two pump IDs and the map will look just as plausible. Before handing it over, I’d ask a technician to match each marker to the equipment register and check the location against what they know from the field.',
        'Si intercambias los identificadores de dos bombas, el plano sigue pareciendo correcto. Antes de entregarlo, contrastaría los marcadores con el inventario y pediría a un técnico que revisara las ubicaciones que conoce sobre el terreno.'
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
      h1: t('Rescheduling a shift inspection', 'Una inspección cambia de hora'),
      intro: t(
        'A holiday moves the inspection from three to four. Rewriting the procedure for a one-hour change would make it easy to miss a step.',
        'Por un festivo, la inspección pasa de las tres a las cuatro. Si hubiera que rehacer el procedimiento para moverlo una hora, sería fácil dejarse un paso.'
      ),
      role: t('Frontend developer and UI/UX designer', 'Desarrollador frontend y diseñador de interfaces'),
      contribution: t(
        'I redesigned the planning interface and built calendar features for the GISize web portal. Our team supported several ways to start the same sequence. An operator could run it on demand, set it to repeat or let a signal trigger it.',
        'Rediseñé la interfaz de planificación y desarrollé funciones de calendario para el portal web de GISize. En el módulo que hicimos, el operador podía iniciar una secuencia a mano, programar su repetición o dejar que una señal la activase.'
      ),
      question: t('One sequence, several ways to start it', 'Una secuencia con varios puntos de partida'),
      decision: t(
        'We kept the start time in the calendar and the order of work in the sequence. In this example the technician logs a reading at 16:00 for review at 17:00. Next week the usual schedule can resume with the same steps intact.',
        'El calendario fija la hora de inicio y la secuencia conserva el orden de las tareas. En el ejemplo, el técnico anota la lectura a las 16:00 para que se revise a las 17:00. La semana siguiente puede recuperar el horario habitual con los mismos pasos.'
      ),
      limit: t(
        'At 17:05 I’d still want to see a record of the review. The calendar tells me it was due. Marking it complete requires confirmation from whoever did the work or the system that ran it.',
        'A las 17:05 buscaría constancia de la revisión. El calendario solo indica que ya era la hora. Para darla por terminada hace falta que la confirme quien la hizo o el sistema que la ejecutó.'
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
      h1: t('The gap in a machine’s pressure history', 'Un hueco en el historial de presión'),
      intro: t(
        'Join the two circles in the chart and the pressure looks almost steady. Leave the gap and a technician can see where the readings stopped.',
        'Si unes los dos círculos de la gráfica, parece que la presión apenas ha variado. El hueco indica dónde dejaron de llegar lecturas.'
      ),
      role: t('Full-stack developer', 'Desarrollador full stack'),
      contribution: t(
        'At Zentinel MDS we collected readings from industrial machinery while it was running. I built the web interface for configuring channels, connected sensors over MQTT and integrated Grafana so the team could follow a signal through a shift.',
        'En Zentinel MDS recogíamos lecturas de las máquinas en marcha. Desarrollé la interfaz web para configurar los canales, conecté sensores por MQTT e integré Grafana para consultar la evolución de una señal a lo largo del turno.'
      ),
      question: t('Following a channel back to the sensor', 'Seguir el rastro de una lectura'),
      decision: t(
        'I used InfluxDB for time series and PostgreSQL for relational data. With a gap like this, I’d check the last timestamp for that channel in InfluxDB, then look for the next message on its MQTT topic. That helps locate the break.',
        'Usé InfluxDB para las series temporales y PostgreSQL para los datos relacionales. Ante un hueco así, consultaría la hora de la última muestra del canal en InfluxDB y buscaría el siguiente mensaje en su tema MQTT. Con esas dos pistas acotaría dónde se pierden las lecturas.'
      ),
      limit: t(
        'A missing sample tells us very little about pressure in the pipe. I built a separate Three.js example where you can let a reading expire and see what happens to the model.',
        'Mientras faltan muestras, seguimos sin saber qué presión había en la tubería. Preparé un ejemplo aparte en Three.js para que puedas dejar caducar una lectura y ver qué ocurre en el modelo.'
      ),
      art: 'signal',
      action: t('Follow a simulated MQTT reading in Three.js', 'Seguir una lectura MQTT simulada en Three.js'),
      href: route(es, '/blog/mqtt-threejs/'),
      next: '/projects/ingreen/',
    },
  ]
}
