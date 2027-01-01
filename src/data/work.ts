import { type Case, translator, product, route, agv } from './site'
import { previous } from './previous'

export function work(es: boolean): Case[] {
  const t = translator(es)
  return [
    {
      id:'ifc', path:'/projects/ifc-viewer-online/', company:t('Independent product','Producto propio'),
      title:'IFC Viewer Online', h1:t('Building IFC Viewer Online','Cómo construí IFC Viewer Online'),
      intro:t('A contractor sends a revised model. You need to check one fan before a meeting. Can you find it and read its rated power without installing any software?', 'Recibes una revisión del modelo antes de una reunión. ¿Puedes encontrar un ventilador y comprobar su potencia nominal sin instalar nada?'),
      role:t('Product & engineering','Producto e ingeniería'),
      contribution:t('I build IFC Viewer Online independently. I design the review workflow and write the software behind it, from opening a file in the browser to explaining why a check flagged an element.', 'Desarrollo IFC Viewer Online por mi cuenta. Diseño el proceso de revisión y escribo el software que lo hace posible, desde abrir un archivo en el navegador hasta explicar por qué una comprobación señala un elemento.'),
      question:t('Why build the tree before anyone asks for it?', '¿Por qué preparar el árbol antes de que alguien lo abra?'),
      decision:t('Waiting for the first click saves work for people who never open the tree. It also makes everyone else wait at the precise moment they need to find something. I build the spatial hierarchy in a worker after loading the model. Navigation can start independently of the validation rules.', 'Esperar al primer clic ahorra trabajo si nadie abre el árbol. También obliga a esperar justo a quien necesita localizar una pieza. Genero la jerarquía espacial en segundo plano al cargar el modelo. Así se puede navegar con independencia de las reglas de validación.'),
      limit:t('Local inspection keeps the file on the device. Memory and graphics capacity set the practical limit. Saving a model online or sharing it by link is a separate choice that uses the server.', 'La inspección local mantiene el archivo en el dispositivo. La memoria y la capacidad gráfica ponen el límite práctico. Guardarlo en la nube o compartirlo por enlace es una decisión aparte que requiere servidor.'),
      art:'building', action:t('Open IFC Viewer Online','Abrir IFC Viewer Online'), href:product+route(es,'/'), next:'/blog/inspect-ifc/'
    },
    {
      id:'agv', path:'/projects/agv-digital-twin/', company:t('Independent simulation','Simulación propia'),
      title:t('Warehouse digital twin','Gemelo digital de almacén'), h1:t('Which vehicles are heading to the same dock?', '¿Qué vehículos van al mismo muelle?'),
      intro:t('Six automated guided vehicles share a warehouse. A dispatch planner can follow a mission from a rack to a dock and see where several routes converge.', 'Seis vehículos de guiado automático comparten un almacén. Quien planifica las expediciones puede seguir una misión desde la estantería hasta el muelle y ver dónde coinciden las rutas.'),
      role:t('End-to-end development','Desarrollo integral'),
      contribution:t('I built the 3D simulation, vehicle behaviour and interface. In the demo, open Fleet and compare the destination codes. Choose a vehicle and follow its mission as the floor changes.', 'Desarrollé la simulación 3D, el comportamiento de los vehículos y la interfaz. En la demo, abre Fleet y compara los destinos. Elige un vehículo y sigue su misión mientras cambia la planta.'),
      question:t('Does a shared destination mean a queue?', '¿Un destino común implica una cola?'),
      decision:t('A fleet list makes it easy to compare battery levels. The floor plan shows whether vehicles bound for D2 are still picking or already waiting at the dock. Keeping both views lets a planner test a suspicion before changing the dispatch order.', 'Una lista permite comparar baterías. El plano revela si los vehículos con destino D2 siguen recogiendo pedidos o ya esperan en el muelle. Con ambas vistas se puede contrastar la sospecha antes de cambiar el orden de expedición.'),
      limit:t('Every order and vehicle here is simulated. To use this on a real floor I would first verify the vehicle IDs, clock drift and the event that actually confirms delivery with the warehouse team.', 'Los pedidos y vehículos son simulados. Para llevarlo a planta, primero contrastaría con el equipo los identificadores, el desfase de los relojes y el evento que confirma una entrega.'),
      art:'warehouse',action:t('Run the 3D simulation','Abrir la simulación 3D'),href:agv,next:'/projects/ingreen/'
    },
    {
      id:'ingreen',path:'/projects/ingreen/',company:'Ingreen Innovación',
      title:t('Digital twin R&D','I+D en gemelos digitales'),h1:t('Connecting industrial data to 3D scenes at Ingreen','De los datos industriales al 3D en Ingreen'),
      intro:t('Two identical tanks sit side by side. A reading arrives at 68%. Which tank should change on screen, and when should the operator stop trusting the value?', 'Dos depósitos idénticos, uno al lado del otro. Llega una lectura del 68 %. ¿Qué depósito debe cambiar en pantalla? ¿Cuándo deja de ser fiable ese dato?'),
      role:t('R&D · Since February 2026','I+D · Desde febrero de 2026'),
      contribution:t('At Ingreen Innovación I work on digital twins. I integrate industrial data, geospatial APIs and web-based 3D scenes. I made this small example separately to explain the integration problem without exposing a project or a client.', 'En Ingreen Innovación trabajo en gemelos digitales. Integro datos industriales, API geoespaciales y escenas 3D en la web. He creado este ejemplo aparte para explicar el problema sin exponer información de proyectos o clientes.'),
      question:t('What happens when the signal stops?', '¿Qué ocurre si se corta la señal?'),
      decision:t('In this example I bind the sensor to TK-02 by ID. After ten seconds without a fresh sample I hide the liquid and label the reading stale. Keeping the last value on screen would be simpler, but it could make a disconnected sensor look healthy.', 'En este ejemplo vinculo el sensor a TK-02 por identificador. Tras diez segundos sin una muestra nueva, oculto el líquido y marco el dato como caducado. Conservar el nivel sería más sencillo, pero un sensor desconectado podría parecer operativo.'),
      limit:t('The ten-second threshold is illustrative. The right interval depends on how quickly the process changes and what decision depends on it. The guide lets you replay a late message.', 'El umbral de diez segundos es ilustrativo. El intervalo depende de la velocidad del proceso y de qué decisión se toma con el dato. En la guía puedes reproducir un mensaje que llega tarde.'),
      art:'tanks',action:t('Replay the readings','Reproducir las lecturas'),href:route(es,'/blog/mqtt-threejs/'),next:'/CasesStudy/zentcore/'
    },
    ...previous(es)
  ]
}
