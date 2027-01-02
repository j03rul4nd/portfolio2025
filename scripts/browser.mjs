import { chromium } from 'playwright-core'
import { readFileSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
const require = createRequire(import.meta.url)
const base = process.env.BASE_URL || 'http://127.0.0.1:4367'
const paths=[...readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
paths.push('/not-a-page/')
const browser = await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{channel:'chrome'})
const issues=[]
const report=(...args)=>{console.error(...args);issues.push(args)}
mkdirSync('.qa/screens',{recursive:true})
try {
  for (const width of [1440,375,768]){
    const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
    p.on('pageerror',err=>report(p.url(),err.message))
    p.on('response',r=>{if(r.status()>=400 && !r.url().endsWith('/not-a-page/')) report(r.status(),r.url())})
    for(const [i,path] of paths.entries()){
      const response=await p.goto(base+path)
      const status = path==='/not-a-page/' ? 404 : 200
      if(response.status()!==status)report(path,response.status(),status)
      const metrics=await p.evaluate(async()=>{
        await document.fonts.ready
        await Promise.all([...document.images].filter(el=>el.clientWidth).map(async img=>{
          img.loading='eager'
          await img.decode()
        }))
        return document.documentElement.scrollWidth
      })
      if(metrics>width)report(width,path,'overflow',metrics)
      await p.screenshot({path:'.qa/screens/'+width+'-'+i+'.jpg',quality:81,fullPage:true})
      if(width!==768 && !process.env.SKIP_AXE){
        await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
        const errs=await p.evaluate(async()=> (await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' ')).slice(0,4)]))
        if(errs.length)report(width,path,JSON.stringify(errs))
      }
      console.log(width,i,path)
    }
    await p.close()
  }
  const p=await browser.newPage({viewport:{width:375,height:812}})
  await p.goto(base+'/')
  await p.keyboard.press('Tab')
  await p.keyboard.press('Enter')
  assert.equal(new URL(p.url()).hash,'#main')
  await p.locator('.mode').click()
  assert.equal(await p.locator('html').getAttribute('data-theme'),'dark')
  await p.locator('.menu-toggle').click()
  assert.ok(await p.locator('#navigation').isVisible())
  assert.ok(await p.locator('#navigation a:first-child').evaluate(a=>a===document.activeElement))
  await p.keyboard.press('Escape')
  assert.ok(!await p.locator('#navigation').isVisible())
  await p.locator('.reel').click()
  assert.ok(await p.locator('dialog').isVisible())
  await p.keyboard.press('Escape')
  assert.ok(await p.locator('video').evaluate(video=>video.paused))
  for(const i of [1,2,0]){
    await p.locator('label[for="layer-'+i+'"]').click()
    assert.ok(await p.locator('#layer-'+i).isChecked())
  }
  await p.locator('#v2').focus()
  await p.keyboard.press('ArrowRight')
  assert.ok(await p.locator('#v3').isChecked())
  for(const id of ['shanghai','tunnel','tokyo']){
    await p.locator('label[for="'+id+'"]').click()
    await p.locator('#'+id+' + label + a img').evaluate(img=>img.decode())
  }
  await p.locator('.switch [lang=es]').click()
  await p.waitForURL(base+'/es/')
  assert.equal(await p.locator('.mode').getAttribute('aria-pressed'),'true')
  await p.locator('.feature .textlink').click()
  await p.waitForURL(base+'/es/projects/ifc-viewer-online/')
  await p.goBack()
  assert.equal(p.url(),base+'/es/')
  for (const width of [320,375,768,1024,1440]){
    await p.setViewportSize({width,height:820})
    for (let i=0;i<6;i++) {
      await p.locator('label[for="v'+i+'"]').click({timeout:3000})
      const box=await p.locator('.callout:visible').boundingBox()
      if(!box||box.x<0||box.x+box.width>width) report(width,i,'vehicle label outside viewport',box)
    }
  }
  await p.setViewportSize({width:375,height:812})
  await p.goto(base+'/es/projects/ifc-viewer-online/')
  for (const key of ['jet-4','stopped','jet-2','running','arrival','approach']) {
    const control=p.locator('#'+key)
    await control.focus()
    await p.keyboard.press('Space')
    assert.ok(await control.isChecked())
  }
  await p.goto(base+'/blog/mqtt-threejs/')
  for(const n of [10,11,0]){
    const btn=p.locator('[data-time="'+n+'"]')
    await btn.click({timeout:4000})
    assert.equal(await btn.getAttribute('aria-pressed'),'true')
  }
  await p.goto(base+'/contact/')
  assert.equal(await p.locator('main [href^="mailto:"]').getAttribute('href'),'mailto:joelbenitezdonari@gmail.com')
  const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:780}})
  for(const path of paths){
    await nojs.goto(base+path)
    if(await nojs.evaluate(()=>document.documentElement.scrollWidth>320)) report(320,path,'overflow')
    assert.ok(await nojs.locator('h1').isVisible())
  }
  console.log('Checked',paths.length,'routes. Issues:',issues.length)
  if(issues.length)process.exitCode=1
} finally {
  await browser.close()
}
