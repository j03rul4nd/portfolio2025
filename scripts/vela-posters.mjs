// Run against the local Astro preview after regenerating vela.bin and rebuilding.
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { transform } from 'esbuild'
import sharp from 'sharp'

const browser=await chromium.launch({
  ...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{channel:'chrome'}),
  args:['--enable-unsafe-swiftshader']
})
try {
  const page=await browser.newPage({viewport:{width:864,height:720},deviceScaleFactor:1.75})
  await page.goto(process.env.BASE_URL||'http://127.0.0.1:4367/')
  await page.setContent('<style>body{margin:0}canvas{width:864px;height:720px}</style><canvas></canvas>')
  const source=readFileSync('src/scene/renderer.ts','utf8')
  const bundle=await transform(source,{loader:'ts',format:'iife',globalName:'scene'})
  await page.addScriptTag({content:bundle.code})
  await page.evaluate(async()=>{window.draw=await window.scene.makeView(document.querySelector('canvas'))})
  for(const layer of [0,1,2]){
    await page.evaluate(i=>window.draw(-.61,i,.245,136),layer)
    const image=await page.screenshot({omitBackground:true})
    for(const width of layer===0?[720,1320]:[960]){
      await sharp(image).resize(width).webp({quality:86,alphaQuality:75})
        .toFile(`public/art/vela-${layer}-${width}.webp`)
    }
  }
} finally {
  await browser.close()
}
