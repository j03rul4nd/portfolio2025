import { translator } from './site'

interface Story {
  accent:string
  part:string
  caption:string
  labels:[string,string,string]
  readings:[string,string,string]
  chapter:string
  scene:string
  archive:string
  closing:string
}

export function studies(es:boolean):Record<string,Story>{
  const t=translator(es)
  return {
    ifc:{
      accent:t('fan stopped','ventilador parado'),
      part:'IfcFan · #239',
      caption:t('Illustrative cutaway of a jet fan. The 22 kW rating comes from the Envalira demo IFC.','Despiece ilustrativo de un ventilador. Los 22 kW proceden del IFC de demostración de Envalira.'),
      labels:[t('Running','En marcha'),t('Stopped','Parado'),t('Exploded view','Despiece')],
      readings:[
        t('The fan is running. Its nameplate says 22 kW.','El ventilador gira. En la placa se leen 22 kW.'),
        t('The rotor stops. The rating on the housing stays at 22 kW.','El rotor se detiene. La placa de la carcasa sigue indicando 22 kW.'),
        t('One fan, two sources. Its rating comes from the file and its state from a signal.','La potencia nominal viene del archivo. El estado del rotor llega por otra vía.')
      ],
      chapter:t('What can you tell from the model?','Qué se puede leer en el modelo'),
      scene:t('A maintenance engineer points at the fan above the road and asks how much power it’s drawing. I can find a number in the model in seconds. Answering the question takes a different source.','Un técnico señala el ventilador que hay sobre la calzada y pregunta cuánto está consumiendo. En el modelo encuentro una cifra enseguida. Para contestarle me falta saber qué mide.'),
      archive:t('The full scene places the fan above a road in Envalira. Try moving between the tunnel, the towers of Shanghai and an underground station in Tokyo.','La escena completa sitúa el ventilador sobre la calzada de Envalira. Desde aquí puedes cambiar de escala y abrir también las torres de Shanghái o una estación bajo las calles de Tokio.'),
      closing:t('A warning worth keeping','El aviso que sí quería conservar')
    },
    agv:{
      accent:t('dock D2','muelle D2'),
      part:'AGV–03 / D2',
      caption:t('Illustrative route for AGV-03. The orange line records the distance travelled.','Recorrido ilustrativo del AGV-03. El trazo naranja marca el camino recorrido.'),
      labels:[t('Rack','Estante'),t('Aisle','Pasillo'),t('Dock','Muelle')],
      readings:[
        t('The order is on board. D2 already appears in the mission.','El pedido ya está a bordo. La misión ya indica D2.'),
        t('AGV-03 is still in the aisle. The destination hasn’t changed.','El AGV-03 recorre el pasillo. El destino sigue siendo D2.'),
        t('The vehicle has arrived. The box is still on the vehicle.','El vehículo ha llegado. La caja sigue a bordo.')
      ],
      chapter:t('Three orders bound for the same dock','Tres pedidos con el mismo destino'),
      scene:t('Imagine you’re dispatching the next order. The fleet list shows D2 three times. Do you send it elsewhere? I built the warehouse so I could pause on that question and look at the floor.','Te toca asignar el siguiente pedido. En la lista de la flota aparece D2 tres veces. ¿Lo mandas a otro muelle? Construí este almacén para poder mirar la planta antes de tomar esa decisión.'),
      archive:t('Select 01, 03 and 04 in this snapshot. Compare their battery levels and positions. In the full simulation, open Fleet and repeat the check as the vehicles move.','Selecciona el 01, el 03 y el 04 en esta instantánea. Compara sus baterías y posiciones. En la simulación completa, abre Fleet y repite la comprobación con los vehículos en movimiento.'),
      closing:t('When does a delivery end?','Cuándo termina una entrega')
    },
    ingreen:{
      accent:t('68%','68 %'),
      part:'TK–02 / MQTT',
      caption:t('Independent tank simulation. Tank 01 has no reading. The hidden level represents missing data.','Simulación propia. El depósito 01 carece de lectura. Ocultar el nivel indica que falta el dato.'),
      labels:['0 s','10 s','11 s'],
      readings:[
        t('TK-02 reports 68%. The other tank has sent nothing.','TK-02 marca un 68 %. Del otro depósito no ha llegado nada.'),
        t('Ten seconds pass. The level is unknown. The tank could still be full.','Pasan diez segundos. Desconozco el nivel. El depósito podría seguir lleno.'),
        t('A fresh reading says 42%. The older 68% packet arrives late and is ignored.','Llega un 42 % reciente. Descarto el 68 % que llegó tarde.')
      ],
      chapter:t('The picture that kept looking right','La imagen que seguía pareciendo correcta'),
      scene:t('Look at the gauge on the second tank. If I disconnect the sensor and leave the gauge alone, how long will it take you to notice? I made this short camera move to show how persuasive a perfectly still reading can be.','Fíjate en el indicador del segundo depósito. Si desconecto el sensor y dejo la última lectura, ¿cuánto tardarías en darte cuenta? Preparé este recorrido de cámara para enseñar lo convincente que resulta una lectura inmóvil.'),
      archive:t('The amber gauge is a snapshot. Above, you can step through the same example with a clock running.','La escala ámbar conserva el instante inicial. En la escena superior puedes avanzar el reloj del mismo ejemplo.'),
      closing:t('Choosing an expiry time','Cuánto dura una lectura')
    },
    bim:{
      accent:t('the wall','del muro'),
      part:'A / 04 · BIM',
      caption:t('Illustrative assembly with a valve and two pipe runs behind a removable wall.','Montaje ilustrativo de una válvula y dos tramos de tubería tras un muro desmontable.'),
      labels:[t('Hide wall','Sin muro'),t('Isolate','Aislar'),t('Full model','Completo')],
      readings:[
        t('With the wall hidden, you can follow the pipe in both directions.','Al retirar el muro puedes seguir la tubería en ambos sentidos.'),
        t('You can inspect the flanges, but where does the pipe go?','Ves las bridas de cerca. ¿Hacia dónde continúa la tubería?'),
        t('Wall A/04 blocks the valve. Hide just that wall to trace the line.','El muro A/04 tapa la válvula. Retira solo ese muro para seguir el circuito.')
      ],
      chapter:t('One more control in the tree','Un control más en el árbol'),
      scene:t('Imagine asking a colleague to trace a line through a plant. Isolating a valve is a good way to examine the bolts. It also removes the very pipes that would answer your question.','Imagina que pides a un compañero que siga una línea por la planta. Aislar la válvula le permite revisar los tornillos de la brida. En ese mismo instante desaparece la tubería que iba a seguir.'),
      archive:t('The archive shows the product in use with a conveyor and a site plan. The valve above is a separate example of a visibility decision.','En el archivo se ven una cinta transportadora y el plano de la instalación. Modelé la válvula aparte para explicar qué ocurre al cambiar la visibilidad.'),
      closing:t('The cost of a hidden object','El coste de una pieza oculta')
    },
    maps:{
      accent:t('the river','del río'),
      part:'P–07 / GIS',
      caption:t('Fictional district around pump P-07. The example route uses the bridge.','Barrio ficticio alrededor de la bomba P-07. El recorrido de ejemplo cruza el puente.'),
      labels:[t('Network','Red'),t('Alarm','Alarma'),t('Access','Acceso')],
      readings:[
        t('P-07 is across the water. The service van is on this bank.','La bomba P-07 queda al otro lado. La furgoneta está en esta orilla.'),
        t('The marker turns orange. The operator keeps the same map extent.','El marcador cambia a naranja sin que el operador pierda el encuadre.'),
        t('The route crosses the bridge before turning back towards the pump.','La ruta pasa por el puente y vuelve hacia la bomba por la otra orilla.')
      ],
      chapter:t('Keep the operator oriented','Conservar el punto de referencia'),
      scene:t('A pump alarm arrives as an operator looks for the nearest river crossing. Recentring the map on the pump would push the bridge out of sight. I want the person on the phone to keep giving directions as the status changes.','Mientras el operador busca por dónde cruzar, salta una alarma. Si el mapa se centra en la bomba, puede dejar el puente fuera de pantalla. Quien da las indicaciones por teléfono necesita poder seguir hablando mientras cambia el estado.'),
      archive:t('This GISize archive image shows equipment markers in a park. I used an invented river crossing above to make the navigation problem visible.','La captura histórica de GISize muestra marcadores en un parque. Para explicar el problema de orientación dibujé un cruce de río ficticio.'),
      closing:t('A convincing map can still be wrong','Un plano convincente también puede fallar')
    },
    schedule:{
      accent:t('later','más tarde'),
      part:'15:00 → 16:00',
      caption:t('A planning dial. Graphite marks the reading, orange the review. Both hands indicate scheduled hours.','Reloj de planificación. La aguja gris marca la lectura y la naranja, la revisión. Ambas indican horas programadas.'),
      labels:[t('Usual day','Habitual'),t('Holiday','Festivo'),'17:05'],
      readings:[
        t('Reading at 15:00. Review at 16:00.','Lectura a las 15:00. Revisión a las 16:00.'),
        t('Both appointments move an hour. The reading still comes first.','Las dos citas avanzan una hora. La lectura sigue siendo el primer paso.'),
        t('The review was due five minutes ago. Has anyone confirmed it?','La revisión estaba prevista hace cinco minutos. ¿Alguien la ha confirmado?')
      ],
      chapter:t('A change to the calendar','Un cambio en el calendario'),
      scene:t('Moving Friday’s inspection should be a small edit. If the person on shift has to recreate the job, they have to remember who takes the reading, who reviews it and how much time to allow.','Mover la inspección del viernes debería ser un cambio pequeño. Si quien está de turno tiene que recrear la tarea, le obligamos a recordar quién toma la lectura, quién la revisa y cuánto tiempo hay que dejar entre ambas.'),
      archive:t('The archive shows the Scheduler & Sequencer interface. The dial above uses an invented inspection to distinguish a start time from a dependency.','La imagen de archivo presenta la interfaz de Scheduler & Sequencer. El reloj usa una inspección ficticia para distinguir la hora de inicio del orden de las tareas.'),
      closing:t('Five minutes after the deadline','Cinco minutos después')
    },
    zent:{
      accent:t('the readings','las lecturas'),
      part:'CH 01 / MQTT',
      caption:t('An illustrative instrument with a simulated pressure signal. The orange circles mark the edges of a gap.','Instrumento ilustrativo con una señal de presión simulada. Los círculos naranjas delimitan el intervalo sin datos.'),
      labels:[t('Samples','Muestras'),t('Join','Unir'),t('Trace','Rastrear')],
      readings:[
        t('Two samples frame a period without any measurements.','Hay dos muestras a los extremos de un intervalo sin mediciones.'),
        t('The dotted line is an interpolation. What happened between the samples is unknown.','El trazo discontinuo es una interpolación. Desconocemos la presión entre las muestras.'),
        t('Use the two timestamps to look for missing messages on the MQTT topic.','Con las dos marcas de tiempo puedes buscar los mensajes en el tema MQTT.')
      ],
      chapter:t('A straight line tells a story','La historia que cuenta una recta'),
      scene:t('You come on shift and scan a pressure chart. A short straight line is easy to read as a quiet spell. Remove that line and the first question changes. Was the sensor still sending anything?','Entras de turno y repasas la gráfica de presión. Un trazo casi recto sugiere unos minutos tranquilos. Al quitarlo, la primera pregunta cambia. ¿Seguía enviando datos el sensor?'),
      archive:t('The archive shows the channel configuration screens. The instrument above is a separate visual explanation of a missing sample.','El archivo muestra las pantallas de configuración de los canales. Construí el instrumento de arriba para ilustrar el efecto de una muestra ausente.'),
      closing:t('What happened in the pipe?','Qué pasó en la tubería')
    }
  }
}
