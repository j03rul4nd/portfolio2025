import { notes } from './notes'
import { work } from './work'
import { name, translator, type Case } from './site'

export interface Page {
  path: string
  title: string
  intro: string
  project?: Case
  guide?: 'inspect-ifc' | 'mqtt-threejs'
  note?: ReturnType<typeof notes>[number]
}

export function pages(es:boolean): Page[] {
  const t = translator(es)
  return [
    {path:'/', title:t('Digital Twin & BIM Software Engineer','Ingeniero de gemelos digitales y BIM'),
      intro:t('I created IFC Viewer Online to help engineers inspect BIM models in a browser. At Ingreen I connect industrial IoT data to 3D digital twins.', 'Creé IFC Viewer Online para revisar modelos BIM en el navegador. En Ingreen conecto datos de IoT industrial con gemelos digitales en 3D.')},
    {path:'/projects/',title:t('Digital twins, BIM & industrial IoT','Gemelos digitales, BIM e IoT industrial'),
      intro:t('Inspect a fan in IFC Viewer Online, trace an alarm on a GIS map or follow a warehouse vehicle. Each case explains a decision I made and how to test it.', 'Inspecciona un ventilador en IFC Viewer Online, localiza una alarma en un mapa GIS o sigue un vehículo en un almacén. En cada caso explico qué decidí y por qué.')},
    {path:'/about/',title:t('From the factory floor to my own BIM viewer','De la planta industrial a mi propio visor BIM'),
      intro:t('I led frontend development for GISize BIM at Becolve. Today I work on digital twins at Ingreen and run my own product, IFC Viewer Online.', 'En Becolve lideré el desarrollo del frontend de GISize BIM. Hoy investigo gemelos digitales en Ingreen y estoy al frente de IFC Viewer Online.')},
    {path:'/impact/',title:t('Which IFC warning should stay?', '¿Qué aviso del validador IFC debía conservar?'),
      intro:t('A user reported a false warning in IFC Viewer Online. I reproduced it in an IFC 4.3 model and wrote a test to keep the warning that mattered.', 'Un usuario detectó un falso positivo en IFC Viewer Online. Lo reproduje en un modelo IFC 4.3 y escribí una prueba para conservar el aviso útil.')},
    {path:'/contact/',title:t('What are you building?', '¿Qué estáis construyendo?'),
      intro:t('If you’re growing an industrial software team, tell me who uses your product, what’s holding you up and where you’d like me to take the lead.', 'Si buscáis reforzar vuestro equipo de software industrial, contadme quién usa el producto, qué os frena y de qué queréis que me encargue.')},
    {path:'/blog/',title:t('Engineering notes','Notas de ingeniería'),
      intro:t('Small models, runnable examples and product decisions from my work with IFC, Three.js and industrial data.', 'Modelos pequeños, ejemplos ejecutables y decisiones de producto de mi trabajo con IFC, Three.js y datos industriales.')},
    {path:'/blog/inspect-ifc/',guide:'inspect-ifc',title:t('How to inspect IFC properties in a browser','Cómo consultar propiedades IFC en el navegador'),
      intro:t('Open a two-wall IFC file, locate a GlobalId and check whether an absent property means the same thing as a false value.', 'Abre un IFC de dos muros, localiza un GlobalId y comprueba si una propiedad ausente significa lo mismo que un valor falso.')},
    {path:'/blog/mqtt-threejs/',guide:'mqtt-threejs',title:t('Connecting MQTT data to a Three.js model','Cómo conectar datos MQTT a un modelo Three.js'),
      intro:t('Simulate a tank level, match it to a mesh by asset ID and reject stale readings. Run the example locally without a broker.', 'Simula el nivel de un depósito, asócialo a una malla por identificador y descarta lecturas caducadas. Ejecuta el ejemplo en local sin bróker.')},
    ...work(es).map(project=>({path:project.path,title:project.h1,intro:project.intro,project})),
    ...notes(es).map(note=>({path:'/blog/'+note.slug+'/', title:note.title,intro:note.intro,note})),
  ]
}
export function pageTitle({path,title,project}:Page,es:boolean) {
  if(path==='/') return title+' | '+name
  if(path==='/contact/') return (es?'Contacta con ':'Contact ')+name+(es?' | Software industrial':' | Industrial software')
  if(project?.id==='ifc') return 'IFC Viewer Online | '+title+' | Joel Benítez'
  if(project?.id==='ingreen') return 'Ingreen | '+(es?'Gemelos digitales e IoT industrial':'Digital twins and industrial IoT')+' | Joel Benítez'
  if(project && ['bim','maps','schedule','zent','agv'].includes(project.id)) return project.title+' | '+title+' | Joel Benítez'
  return title+' | '+name
}
