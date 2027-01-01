import rss from '@astrojs/rss'
import {pages} from '../data/pages'
import {published, name} from '../data/site'

export function GET({site}){
  return rss({
    title: name + ' | Engineering notes',
    description: 'BIM, digital twins and industrial software.',
    site,
    items:pages(false).filter(p=>p.guide||p.note).map(p=>({
      title:p.title,link:p.path,description:p.intro,pubDate:new Date(published)
    }))
  })
}
