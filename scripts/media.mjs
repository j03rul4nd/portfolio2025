import sharp from 'sharp'

// Source from scripts/art.py. No Blender assets are needed at build time.
for (const width of [600, 960, 1500]) {
  await sharp('.qa/warehouse.png').resize(width).webp({quality:85,effort:5})
    .toFile('public/art/warehouse-'+width+'.webp')
}
