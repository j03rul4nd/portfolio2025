// Offline checks for Astro's static output. Run after `npm run build`.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, sep } from 'node:path'
import { load } from 'cheerio'

const origin = 'https://joelbenitez.dev'
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const issues = new Set()
const report = (route, message) => issues.add(`${route} — ${message}`)
const files = new Set()
const pages = new Map()
const external = new Set()
const titles = new Map()
const descriptions = new Map()
const authors = new Set()
const read = file => readFileSync(join(dist, file), 'utf8')
const notFound = '/404.html'
const retired = /rapid[\s_-]*invoice/i

// Use a case-sensitive inventory even on Windows, especially for /CasesStudy/.
for (const name of readdirSync(dist, { recursive: true })) {
  const file = '/' + name.split(sep).join('/')
  if (file.endsWith('.html')) {
    const route = file.replace(/\/index\.html$/, '/')
    const $ = load(read(file))
    const ids = new Set()
    $('[id]').each((_, el) => {
      const id = $(el).attr('id')
      if (!id || ids.has(id)) report(route, `missing or duplicate id="${id}"`)
      ids.add(id)
    })
    pages.set(route, { $, ids, links: new Set() })
  } else if (/\.[^/]+$/.test(file)) files.add(file)
}

function unique(map, value, route) {
  const key = value.toLowerCase().replace(/\s+/g, ' ')
  if (map.has(key)) report(route, `duplicates ${map.get(key)}: ${value}`)
  map.set(key, route)
}

function checkURL(route, raw, navigation = false) {
  const url = raw?.trim()
  if (!url || url === '#' || retired.test(url)) return report(route, `invalid link: "${raw}"`)
  if (/^(mailto:|tel:|data:)/i.test(url)) return
  let target, path, id
  try {
    target = new URL(url, origin + route)
    path = decodeURIComponent(target.pathname)
    id = decodeURIComponent(target.hash.slice(1))
  } catch {
    return report(route, `malformed URL: ${url}`)
  }
  if (target.origin !== origin) {
    if (target.protocol !== 'https:' || target.hostname === 'www.joelbenitez.dev') report(route, `unexpected origin: ${url}`)
    external.add(target.href)
    return
  }
  if (files.has(path)) return
  const page = pages.get(path)
  if (!page || (path === notFound && !(route === notFound && url.startsWith('#')))) {
    return report(route, `missing or noncanonical target: ${url}`)
  }
  if (id && !page.ids.has(id)) report(route, `missing anchor: ${url}`)
  if (navigation) pages.get(route).links.add(path)
}

function checkCSS(route, css) {
  for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) checkURL(route, url)
}

function checkLinks(route, $) {
  $('a[href], button').each((_, el) => {
    if (retired.test($(el).text()) || retired.test($(el).attr('aria-label'))) report(route, 'retired product CTA')
  })
  $('[href], [src], [poster], [srcset], [imagesrcset]').each((_, el) => {
    for (const attr of ['href', 'src', 'poster', 'srcset', 'imagesrcset']) {
      const value = $(el).attr(attr)
      if (value === undefined) continue
      if (attr.endsWith('srcset')) {
        // A data URI can contain a comma before its payload.
        for (const [, url] of value.matchAll(/(?:^|,)\s*(data:\S+|[^,\s]+)[^,]*/gi)) checkURL(route, url)
      } else checkURL(route, value, el.name === 'a' && attr === 'href')
    }
  })
  $('style, [style]').each((_, el) => checkCSS(route, $(el).attr('style') ?? $(el).text()))
  $('img').each((_, el) => {
    if (!$(el).is('[alt][width][height]')) report(route, `missing image alt or dimensions: ${$(el).attr('src')}`)
  })
  for (const attr of ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for']) {
    $(`[${attr}]`).each((_, el) => {
      for (const id of $(el).attr(attr).split(/\s+/)) {
        if (!pages.get(route).ids.has(id)) report(route, `unresolved ${attr}: ${id}`)
      }
    })
  }
}

function checkStructuredData(route, $, english) {
  const types = new Set()
  function visit(node) {
    if (!node || typeof node !== 'object') return
    for (const type of [node['@type']].flat()) if (type) types.add(type)
    if (node['@type'] === 'Person') {
      if (!node['@id']?.startsWith?.(origin + '/')) report(route, 'missing local Person @id')
      else authors.add(node['@id'])
    }
    if (typeof node.url === 'string') checkURL(route, node.url)
    Object.values(node).forEach(visit)
  }
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const json = JSON.parse($(el).text())
      for (const root of [json].flat()) {
        if (!/^https?:\/\/schema\.org\/?$/.test(root?.['@context'])) report(route, 'missing schema.org context')
        visit(root)
      }
    } catch (error) {
      report(route, `invalid JSON-LD: ${error.message}`)
    }
  })
  if (!types.size) report(route, 'missing JSON-LD entities')
  if (english === '/' && !types.has('WebSite')) report(route, 'missing WebSite')
  if (english === '/about/' && !types.has('ProfilePage')) report(route, 'missing ProfilePage')
  if (english.split('/').length > 3 && !types.has('BreadcrumbList')) report(route, 'missing BreadcrumbList')
  if (/^\/blog\/(inspect-ifc|mqtt-threejs)\/$/.test(english) && !types.has('TechArticle')) report(route, 'missing TechArticle')
}

function checkPage(route, $) {
  function required(selector, attr) {
    const el = $(selector)
    const value = (attr ? el.attr(attr) : el.text())?.trim() ?? ''
    if (el.length !== 1 || !value) report(route, `expected one non-empty ${selector}`)
    return value
  }
  const headline = required('h1')
  if (route === '/' || route === '/es/') {
    const role = route === '/' ? /digital twin.*BIM.*engineer/i : /ingeniero.*gemelos digitales.*BIM/i
    if (!role.test(headline) || !$('title').text().startsWith(headline)) {
      report(route, 'lead with the engineering role in the H1 and title')
    }
  }
  required('main')
  required('head meta[name="viewport"]', 'content')
  checkLinks(route, $)
  const noindex = $('meta[name="robots"], meta[name="googlebot"]').toArray()
    .some(el => /\b(noindex|none)\b/i.test($(el).attr('content')))
  if (noindex !== (route === notFound)) report(route, 'incorrect indexing directive')
  if (route === notFound) return
  if ($('meta[http-equiv="refresh" i]').length) report(route, 'HTML redirect must not be indexed')

  const es = route.startsWith('/es/')
  const english = es ? route.slice(3) : route
  if (!route.endsWith('/')) report(route, 'missing trailing slash')
  if ($('html').attr('lang') !== (es ? 'es' : 'en')) report(route, 'wrong html language')
  unique(titles, required('head > title'), route)
  unique(descriptions, required('head meta[name="description"]', 'content'), route)
  const canonical = required('head link[rel="canonical"]', 'href')
  if (canonical !== origin + route) report(route, `invalid canonical: ${canonical}`)
  const translations = { en: english, es: '/es' + english, 'x-default': english }
  if ($('head link[hreflang]').length !== 3) report(route, 'expected exactly three language alternates')
  for (const [lang, path] of Object.entries(translations)) {
    const href = required(`head link[rel="alternate"][hreflang="${lang}"]`, 'href')
    if (href !== origin + path || !pages.has(path)) report(route, `invalid ${lang} alternate: ${href}`)
  }
  for (const key of ['og:url', 'og:title', 'og:description', 'og:type', 'og:image',
    'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    const value = required(`head meta[property="${key}"], head meta[name="${key}"]`, 'content')
    if (key === 'og:url' && value !== canonical) report(route, 'og:url differs from canonical')
    if (key.endsWith(':image') && (!value.startsWith(origin + '/') || !files.has(value.slice(origin.length)))) {
      report(route, `missing local ${key}: ${value}`)
    }
  }
  checkStructuredData(route, $, english)
}

function checkSitemap() {
  const robots = files.has('/robots.txt') ? read('/robots.txt').replace(/#.*$/gm, '') : ''
  if (!/^Sitemap:\s*https:\/\/joelbenitez\.dev\/sitemap-index\.xml\s*$/im.test(robots)) report('/robots.txt', 'missing sitemap')
  if (!/^User-agent:\s*\*\s*$/im.test(robots)) report('/robots.txt', 'missing default user-agent')
  for (const group of robots.split(/(?=^User-agent:)/im)) {
    if (!/^User-agent:\s*(\*|Googlebot)\s*$/im.test(group)) continue
    // This site uses simple path prefixes, with public pages under both language roots.
    for (const [, prefix] of group.matchAll(/^Disallow:[ \t]*(\/[^\s*]*)\*?[ \t]*$/gim)) {
      if (prefix === '/') report('/robots.txt', 'site blocked')
      else if ([...pages.keys()].some(path => path !== notFound && path.startsWith(prefix))) {
        report('/robots.txt', `page blocked by ${prefix}`)
      }
    }
  }
  function locations(file, selector) {
    if (!files.has(file)) {
      report(file, 'missing XML file')
      return []
    }
    const $ = load(read(file), { xml: true })
    const entries = $(selector).toArray().map(el => $(el).text().trim())
    if (!entries.length || entries.length !== new Set(entries).size) report(file, 'empty or duplicate XML entries')
    return entries
  }
  const listed = new Set()
  for (const url of locations('/sitemap-index.xml', 'sitemapindex > sitemap > loc')) {
    if (!url.startsWith(origin + '/')) {
      report('/sitemap-index.xml', `incorrect origin: ${url}`)
      continue
    }
    const file = url.slice(origin.length)
    for (const entry of locations(file, 'urlset > url > loc')) {
      const path = entry.slice(origin.length)
      if (!entry.startsWith(origin + '/') || !pages.has(path) || path === notFound || listed.has(path)) report(file, `invalid URL: ${entry}`)
      listed.add(path)
    }
  }
  for (const route of pages.keys()) if (route !== notFound && !listed.has(route)) report(route, 'missing from sitemap')
  for (const url of locations('/rss.xml', 'rss > channel > item > link')) {
    if (!url.startsWith(origin + '/') || !listed.has(url.slice(origin.length))) report('/rss.xml', `unknown article: ${url}`)
  }
}

for (const [route, { $ }] of pages) checkPage(route, $)
for (const file of files) if (file.endsWith('.css')) checkCSS(file, read(file))
if (!pages.has('/')) report('/', 'missing home page')
if (!pages.has(notFound)) report(notFound, 'missing 404 page')
if (authors.size !== 1) report('Person', 'expected a single stable author ID')
checkSitemap()

// Only actual HTML links count towards click depth, never sitemaps or <head> alternates.
const depth = new Map([['/', 0]])
for (const [route, steps] of depth) {
  for (const path of pages.get(route)?.links ?? []) if (!depth.has(path)) depth.set(path, steps + 1)
}
for (const route of pages.keys()) {
  if (route === notFound) continue
  if (!depth.has(route)) report(route, 'unreachable from home')
  else if (depth.get(route) > 3) report(route, 'more than three clicks from home')
}
if (process.argv.includes('--external')) console.log([...external].sort().join('\n'))
console.log(`${pages.size} HTML files, ${external.size} external URLs inventoried (offline), ${issues.size} issues.`)
if (issues.size) {
  console.error([...issues].sort().join('\n'))
  process.exitCode = 1
}
