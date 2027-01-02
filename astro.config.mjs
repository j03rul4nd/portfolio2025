import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://joelbenitez.dev',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: url => !/\/404(?:\.html|\/)?$/.test(url) })],
})
