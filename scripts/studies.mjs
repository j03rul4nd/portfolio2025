import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const origin=process.env.BASE_URL||'http://127.0.0.1:4367'
const browser=await chromium.launch({
  ...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{channel:'chrome'}),
  args:['--enable-unsafe-swiftshader']
})
const paths=['projects/ifc-viewer-online','projects/agv-digital-twin','projects/ingreen','CasesStudy/gisizebim','CasesStudy/gisizemaps','CasesStudy/gisizescheduler','CasesStudy/zentcore']
const problems=[]
mkdirSync('.qa/studies',{recursive:true})
try {
  const page=await browser.newPage({viewport:{width:1280,height:840},colorScheme:'dark'})
  page.setDefaultTimeout(12000)
  page.on('pageerror',err=>problems.push([page.url(),err.message]))
  page.on('response',r=>{if(r.status()>=400)problems.push([page.url(),r.status(),r.url()])})
  for(const path of paths){
    await page.goto(origin+'/es/'+path+'/')
    const root=page.locator('[data-study]')
    const id=await root.getAttribute('data-study')
    const before=await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name))
    assert.ok(!before.some(s=>s.includes('/_astro/index.')||s.endsWith('.mp4')),path+' eager engine or video')
    await page.evaluate(()=>document.fonts.ready)
    await page.screenshot({path:'.qa/studies/'+id+'.jpg',quality:90,fullPage:true})
    for(const n of [1,2,0]){
      await root.locator('label').nth(n).click()
      await page.waitForSelector('.rendering canvas')
      await page.waitForTimeout(n===0?3000:1550)
      assert.ok(await root.locator('input').nth(n).isChecked())
      assert.ok(await root.locator('.reading .p'+n).isVisible())
      assert.equal(await root.locator('canvas').evaluate(canvas=>canvas.width>310),true)
      await root.screenshot({path:'.qa/studies/'+id+'-'+n+'.jpg',quality:84})
    }
    console.log(id,'3 states OK')
  }
  await page.locator('.study button').click()
  await page.waitForSelector('.study .playing')
  await page.waitForSelector('.study .playing',{state:'hidden'})
  assert.ok(await page.locator('.study input').nth(2).isChecked())
  const fallback=await browser.newPage({viewport:{width:360,height:780},javaScriptEnabled:false})
  for(const path of paths){
    await fallback.goto(origin+'/'+path+'/')
    const root=fallback.locator('[data-study]')
    await root.locator('label').nth(2).click()
    await root.locator('img.p2').evaluate(img=>img.decode())
    assert.ok(await root.locator('.reading .p2').isVisible())
  }
  assert.deepEqual(problems,[])
  console.log('Playback, keyboard-ready controls, no-JS plates and on-demand engine OK')
} finally {
  await browser.close()
}
