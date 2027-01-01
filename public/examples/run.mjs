import { CylinderGeometry, Mesh, Scene } from 'three'
import { scenario } from './tank.mjs'

const scene = new Scene()
const geometry = new CylinderGeometry(0.35, 0.35, 1)
const meshes = new Map()
for (const id of ['TK-01', 'TK-02']) {
  const liquid = new Mesh(geometry)
  liquid.name = id
  liquid.position.x = meshes.size
  liquid.visible = false
  scene.add(liquid)
  meshes.set(id, liquid)
}

for (const seconds of [0, 10, 11]) {
  scenario(meshes, seconds)
  const { userData, scale, visible } = meshes.get('TK-02')
  console.log(seconds, userData.stale ? 'stale' : userData.percent + '%', scale.y, visible)
}
