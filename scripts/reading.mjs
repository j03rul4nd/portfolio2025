import { webkit, chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const base = process.env.BASE_URL || 'http://127.0.0.1:4367'
const paths=[...readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
const failures=[]
mkdirSync('.qa/reading',{recursive:true})
const spacing='body :where(h1,h2,h3,p,a,span,button,label,small,code,strong,dt,dd,legend,figcaption){line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'
for(const [engine,binary] of [[webkit,process.env.WEBKIT_BIN],[chromium,process.env.CHROME_BIN]]){
  const b=await engine.launch(binary?{executablePath:binary}:{})
  console.log(engine.name(), b.version())
  try{
    const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'})
    p.on('pageerror',err=>failures.push([p.url(),err.message]))
    for(const [i,path] of paths.entries()){
      await p.goto(base+path,{waitUntil:'load'})
      await p.evaluate(()=>document.fonts.ready)
      if(!await p.evaluate(()=>document.fonts.check('16px Inter')))failures.push([path,'font'])
      async function check(mode){
        const result=await p.evaluate(()=>{
          if(document.documentElement.scrollWidth<=document.documentElement.clientWidth)return ''
          return [...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().right>innerWidth+1).slice(0,5).map(el=>el.nodeName+'.'+el.className).join(' ')||'viewport'
        })
        if(result)failures.push([engine.name(),path,mode,result])
      }
      if (await p.locator('[data-study]').count()) {
        for (const k of [1,2,0]) {
          await p.locator('.study label').nth(k).tap()
          await p.locator('.study img.p'+k).evaluate(img=>img.decode())
          assert.ok(await p.locator('.reading .p'+k).isVisible())
        }
      }
      await check('phone')
      if([0,16,20,22,35,40].includes(i))await p.screenshot({path:'.qa/reading/'+engine.name()+i+'.jpg',quality:80,fullPage:true})
      if(path==='/es/'){
        for(const id of ['layer-1','layer-2','layer-0']){
          await p.locator('label[for="'+id+'"]').tap()
          assert.ok(await p.locator('#'+id).isChecked())
        }
        for(const i of [0,1,2,3,4,5]){
          await p.locator('label[for="v'+i+'"]').tap()
          assert.ok(await p.locator('#v'+i).isChecked())
          // Measure the text. The leader line extends beyond the bubble by design.
          if(await p.locator('.callout:visible').evaluate(el=>{
            const box=el.getBoundingClientRect()
            return [...el.children].some(child=>{
              const range=document.createRange()
              range.selectNodeContents(child)
              const bounds=range.getBoundingClientRect()
              return bounds.left<box.left || bounds.right>box.right
            })
          }))
            failures.push([engine.name(),'clipped callout',i])
        }
        await p.locator('label[for="shanghai"]').tap()
        assert.ok(await p.locator('#shanghai').isChecked())
      }
      if(path==='/es/projects/ifc-viewer-online/'){
        await p.locator('label[for="arrival"]').tap()
        await p.locator('#jet-4').tap()
        await p.locator('#stopped').tap()
        for (const id of ['arrival','stopped','jet-4'])assert.ok(await p.locator('#'+id).isChecked())
      }
      if(path==='/es/blog/mqtt-threejs/'){
        await p.locator('[data-time="10"]').tap()
        assert.equal(await p.locator('[data-time="10"]').getAttribute('aria-pressed'),'true')
      }
      const style=await p.addStyleTag({content:spacing})
      await check('spacing')
      await style.evaluate(el=>el.remove())
      await p.setViewportSize({width:844,height:390})
      await check('landscape')
      await p.setViewportSize({width:1280,height:850})
      await p.addStyleTag({content:'html {font-size:200%!important}'})
      await check('double font')
      await p.setViewportSize({width:390,height:844})
    }
  } finally {await b.close()}
}
console.log('Routes per engine:',paths.length,'issues:',failures.length,failures)
if(failures.length)process.exitCode=1
