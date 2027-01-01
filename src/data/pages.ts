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
    {path:'/', title:t('Digital Twin & Industrial Software Engineer','Ingeniero de software industrial y gemelos digitales'),
      intro:t('I build 3D tools for the people who run factories, buildings and infrastructure. I work in R&D at Ingreen and build IFC Viewer Online independently.', 'Desarrollo herramientas 3D para quienes gestionan fábricas, edificios e infraestructuras. Trabajo en I+D en Ingreen y desarrollo IFC Viewer Online por mi cuenta.')},
    {path:'/projects/',title:t('Digital twins, BIM & industrial IoT','Gemelos digitales, BIM e IoT industrial'),
      intro:t('From a machine signal to a city map. Explore my independent products, my work with engineering teams and the decisions behind each interface.', 'De la señal de una máquina al mapa de una ciudad. Explora mis productos propios, el trabajo en equipo y las decisiones detrás de cada interfaz.')},
    {path:'/about/',title:t('From industrial automation to digital twins','De la automatización industrial a los gemelos digitales'),
      intro:t('I’m Joel Benítez Donari. I started in automation and robotics, close enough to machines to see what gets lost between a sensor and a screen.', 'Soy Joel Benítez Donari. Empecé en automatización y robótica, lo bastante cerca de las máquinas para ver qué se pierde entre un sensor y una pantalla.')},
    {path:'/impact/',title:t('When a valid pipe triggers a warning','Cuando una tubería válida genera un aviso'),
      intro:t('A user reopened an IFC 4.3 issue I thought was resolved. The key to reproducing it was a road elsewhere in the model.', 'Un usuario reabrió una incidencia de IFC 4.3 que daba por resuelta. La clave para reproducirla era una carretera en otra parte del modelo.')},
    {path:'/contact/',title:t('Talk to Joel Benítez Donari','Contacta con Joel Benítez Donari'),
      intro:t('Building an industrial product or growing an engineering team? Tell me which decision is hardest to make today and what your team can already see.', '¿Estás creando un producto industrial o ampliando tu equipo de ingeniería? Cuéntame qué decisión os cuesta tomar y de qué información disponéis hoy.')},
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
export function pageTitle({path,title,project}:Page) {
  if(path==='/') return name+' | '+title
  if(path==='/contact/') return title
  if(project && ['bim','maps','schedule','zent','agv'].includes(project.id)) return project.title+' | '+title+' | Joel Benítez'
  return title+' | '+name
}
