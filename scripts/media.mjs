import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

await mkdir('public/art', { recursive:true })
for (const name of ['warehouse','building']) {
  const src = sharp('.qa/'+name+'.png')
  for (const width of [600, 960, 1500]) {
    await src.clone().resize(width).webp({quality:85,effort:5}).toFile('public/art/'+name+'-'+width+'.webp')
  }
  const model = await src.clone().resize(815).png().toBuffer()
  const label = name==='warehouse' ? 'Digital twins' : 'BIM &amp; GIS'
  const text = Buffer.from(`<svg width="1200" height="630">
    <g font-family="Arial, sans-serif" fill="#f3f5ef">
      <path fill="#c0fc62" d="M56 70h57v6H56z"/>
      <text x="54" y="255" font-size="78" font-weight="bold">Joel</text>
      <text x="54" y="343" font-size="78" font-weight="bold">Benítez</text>
      <text x="56" y="428" font-size="40" fill="#c0fc62">${label}</text>
      <text x="56" y="560" font-size="25">joelbenitez.dev</text>
    </g></svg>`)
  await sharp({create:{width:1200,height:630,channels:3,background:'#101214'}})
    .composite([{input:model,top:15,left:373},{input:text}]).jpeg({quality:83}).toFile('public/art/'+name+'.jpg')
}
