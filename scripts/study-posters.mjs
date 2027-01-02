import { chromium } from 'playwright-core'
import { build } from 'esbuild'
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const {outputFiles}=await build({
  entryPoints:['src/scene/studies/index.js'],format:'iife',globalName:'project',bundle:true,write:false
})
await mkdir('public/studies',{recursive:true})
const browser=await chromium.launch({
  ...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{channel:'chrome'}),
  args:['--enable-unsafe-swiftshader']
})
try{
  const ids=process.argv.length>2?process.argv.slice(2):['ifc','agv','ingreen','bim','maps','schedule','zent']
  for(const id of ids){
    const page=await browser.newPage({viewport:{width:1250,height:1000}})
    await page.setContent('<style>body{margin:0}canvas{width:1250px;height:1000px}</style><canvas></canvas>')
    await page.addScriptTag({content:outputFiles[0].text})
    await page.evaluate(id=>{window.draw=window.project.makeStudy(document.querySelector("canvas"),id)},id)
    for(const n of [0,1,2]){
      await page.evaluate(n=>window.draw(n),n)
      const png=await page.screenshot({omitBackground:true})
      for(const size of n===0?[650,1250]:[900]){
        const out=await sharp(png).resize(size).webp({quality:86,alphaQuality:85})
          .toFile('public/studies/'+id+'-'+n+'-'+size+'.webp')
        console.log(id,n,size,out.size)
      }
    }
    await page.close()
  }
} finally {
  await browser.close()
}
