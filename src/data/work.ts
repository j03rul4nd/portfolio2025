import { type Case, translator, product, route, agv } from './site'
import { previous } from './previous'

export function work(es: boolean): Case[] {
  const t = translator(es)
  return [
    {
      id:'ifc', path:'/projects/ifc-viewer-online/', company:t('Independent product','Producto propio'),
      title:'IFC Viewer Online', h1:t('22 kW with the fan stopped','22 kW con el ventilador parado'),
      intro:t('The Envalira model shows the same value after you stop the fan. Can you use the IFC property to work out how much electricity it draws?', 'En el modelo de Envalira, la ficha del ventilador conserva el mismo valor al cortar la señal de marcha. ¿Sirve para calcular el consumo?'),
      role:t('Product & engineering','Producto e ingeniería'),
      contribution:t('I created IFC Viewer Online. I decide which problems to tackle, design the review workflow and write the code. When someone reports a false warning, I can trace it from the element they selected to the rule that flagged it.', 'Creé IFC Viewer Online. Decido qué problemas abordar, diseño el proceso de revisión y escribo el código. Cuando alguien comunica un falso positivo, puedo seguir el rastro desde la pieza que seleccionó hasta la regla que generó el aviso.'),
      question:t('Why build the tree before anyone asks for it?', '¿Por qué preparar el árbol antes de que alguien lo abra?'),
      decision:t('Waiting for the first click saves work for people who never open the tree. It also makes everyone else wait at the precise moment they need to find something. I build the spatial hierarchy in a worker after loading the model. Navigation can start independently of the validation rules.', 'Esperar al primer clic ahorra trabajo si nadie abre el árbol. También obliga a esperar justo a quien necesita localizar una pieza. Genero la jerarquía espacial en segundo plano al cargar el modelo. Así se puede navegar con independencia de las reglas de validación.'),
      limit:t('Local inspection keeps the file on the device. Memory and graphics capacity set the practical limit. Saving a model online or sharing it by link is a separate choice that uses the server.', 'La inspección local mantiene el archivo en el dispositivo. La memoria y la capacidad gráfica ponen el límite práctico. Guardarlo en la nube o compartirlo por enlace es una decisión aparte que requiere servidor.'),
      art:'building', action:t('Open IFC Viewer Online','Abrir IFC Viewer Online'), href:product+route(es,'/'), next:'/blog/inspect-ifc/'
    },
    {
      id:'agv', path:'/projects/agv-digital-twin/', company:t('Independent simulation','Simulación propia'),
      title:t('Warehouse digital twin','Gemelo digital de almacén'), h1:t('Three vehicles bound for dock D2', 'Tres vehículos hacia el muelle D2'),
      intro:t('Six automated guided vehicles share a simulated warehouse. Three are heading to the same dock. Are they queuing or still on their way?', 'Seis vehículos de guiado automático comparten un almacén simulado. Tres van al mismo muelle. ¿Hay cola o todavía están de camino?'),
      role:t('End-to-end development','Desarrollo integral'),
      contribution:t('I built the warehouse simulation, programmed the vehicles and designed the interface so a planner could move from a mission in the fleet list to a vehicle on the floor.', 'Programé el movimiento de los vehículos, modelé el almacén en 3D y diseñé la interfaz para poder pasar de la lista de misiones a un vehículo concreto en planta.'),
      question:t('Does a shared destination mean a queue?', '¿Un destino común implica una cola?'),
      decision:t('A fleet list makes it easy to compare battery levels. The floor plan shows whether vehicles bound for D2 are still picking or already waiting at the dock. Keeping both views lets a planner test a suspicion before changing the dispatch order.', 'Una lista permite comparar baterías. El plano revela si los vehículos con destino D2 siguen recogiendo pedidos o ya esperan en el muelle. Con ambas vistas se puede contrastar la sospecha antes de cambiar el orden de expedición.'),
      limit:t('Every order and vehicle here is simulated. To use this on a real floor I would first verify the vehicle IDs, clock drift and the event that actually confirms delivery with the warehouse team.', 'Los pedidos y vehículos son simulados. Para llevarlo a planta, primero contrastaría con el equipo los identificadores, el desfase de los relojes y el evento que confirma una entrega.'),
      art:'warehouse',action:t('Run the 3D simulation','Abrir la simulación 3D'),href:agv,next:'/projects/ingreen/'
    },
    {
      id:'ingreen',path:'/projects/ingreen/',company:'Ingreen Innovación',
      title:t('Digital twin R&D','I+D en gemelos digitales'),h1:t('Would you trust that 68%?','¿Sigue siendo fiable ese 68 %?'),
      intro:t('A level sensor stops transmitting. In the digital twin the tank looks steady. Step through eleven seconds to see how I handle the reading in this simulation.', 'Un sensor de nivel deja de transmitir. En el gemelo digital el depósito parece estable. Avanza once segundos para ver cómo trato el dato en esta simulación.'),
      role:t('R&D · Since February 2026','I+D · Desde febrero de 2026'),
      contribution:t('At Ingreen Innovación I work on digital twins. I integrate industrial data, geospatial APIs and web-based 3D scenes. I made this small example separately to explain the integration problem without exposing a project or a client.', 'En Ingreen Innovación trabajo en gemelos digitales. Integro datos industriales, API geoespaciales y escenas 3D en la web. He creado este ejemplo aparte para explicar el problema sin exponer información de proyectos o clientes.'),
      question:t('What happens when the signal stops?', '¿Qué ocurre si se corta la señal?'),
      decision:t('In this example I bind the sensor to TK-02 by ID. After ten seconds without a fresh sample I hide the liquid and label the reading stale. Keeping the last value on screen would be simpler, but it could make a disconnected sensor look healthy.', 'En este ejemplo vinculo el sensor a TK-02 por identificador. Tras diez segundos sin una muestra nueva, oculto el líquido y marco el dato como caducado. Conservar el nivel sería más sencillo, pero un sensor desconectado podría parecer operativo.'),
      limit:t('The ten-second threshold is illustrative. The right interval depends on how quickly the process changes and what decision depends on it. The guide lets you replay a late message.', 'El umbral de diez segundos es ilustrativo. El intervalo depende de la velocidad del proceso y de qué decisión se toma con el dato. En la guía puedes reproducir un mensaje que llega tarde.'),
      art:'tanks',action:t('Replay the readings','Reproducir las lecturas'),href:route(es,'/blog/mqtt-threejs/')+'#tank-example',next:'/CasesStudy/zentcore/'
    },
    ...previous(es)
  ]
}
