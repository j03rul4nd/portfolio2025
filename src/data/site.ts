export const name = 'Joel Benítez Donari'
export const email = 'joelbenitezdonari@gmail.com'
export const github = 'https://github.com/j03rul4nd'
export const linkedin = 'https://www.linkedin.com/in/joel-benitez-iiot-industry/'
export const product = 'https://www.ifcvieweronline.eu'
export const decisions = github + '/ifc-viewer-online/blob/2b608e22f04abdef436d1a59b108cb12b5cb5118/DECISIONS.md'
export const agv = product + '/msp-global/?open=agv'
export const tokyo = product + '/?scene=/scenes/tokyo-tochomae-station.scene.json'
export const published = '2027-01-01'
export const route = (es: boolean, path: string) => (es ? '/es' : '') + path
export const translator = (es: boolean) => (en: string, spanish: string) => es ? spanish : en
export type Illustration = 'building'|'warehouse'|'map'|'tanks'|'scheduler'|'terrain'|'pbr'|'qr'|'signal'

export interface Case {
  id: string
  path: string
  company: string
  title: string
  h1: string
  intro: string
  role: string
  contribution: string
  question: string
  decision: string
  limit: string
  art: Illustration
  action: string
  href: string
  next: string
}
