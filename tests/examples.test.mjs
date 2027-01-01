import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Box3, CylinderGeometry, Mesh } from 'three'
import { expire, receive, scenario } from '../public/examples/tank.mjs'

const topic = 'demo/TK-02/level'
const payload = (percent, measuredAt) =>
  JSON.stringify({ asset: 'TK-02', percent, measuredAt })
const tanks = () => new Map(['TK-01', 'TK-02'].map(id => {
  const mesh = new Mesh(new CylinderGeometry(0.35, 0.35, 1))
  mesh.visible = false
  return [id, mesh]
}))

test('only TK-02 fills, from the bottom, and goes stale even in silence', () => {
  const meshes = tanks()
  const liquid = meshes.get('TK-02')
  scenario(meshes, 0)
  const bounds = new Box3().setFromObject(liquid)
  assert.equal(bounds.min.y, 0)
  assert.equal(bounds.max.y, 0.68)
  assert.equal(liquid.visible, true)
  assert.equal(meshes.get('TK-01').userData.measuredAt, undefined)
  assert.equal(meshes.get('TK-01').visible, false)
  expire(meshes, liquid.userData.measuredAt + 9999)
  assert.equal(liquid.visible, true)
  scenario(meshes, 10)
  assert.equal(liquid.visible, false)
  assert.equal(liquid.userData.stale, true)
  scenario(meshes, 11)
  assert.equal(liquid.visible, true)
  assert.equal(liquid.userData.stale, false)
  assert.equal(liquid.scale.y, 0.42)
})

test('invalid input, old readings, duplicates and clock skew leave state intact', () => {
  const meshes = tanks()
  const now = 15_000
  assert.ok(receive(meshes, topic, payload(100, now - 1), now))
  const data = [
    'null', 'broken JSON', '{}', payload(101, now), payload(-1, now),
    payload('50', now), payload(5, now + 1), payload(5, now - 1),
    payload(5, now - 2), payload(5, '15000'),
    payload(5, now).replace('TK-02', 'unknown'),
  ]
  for (const json of data) assert.equal(receive(meshes, topic, json, now), false)
  assert.equal(receive(meshes, 'demo/TK-01/level', payload(50, now), now), false)
  assert.equal(meshes.get('TK-02').scale.y, 1)
  assert.equal(receive(tanks(), topic, payload(5, now - 10_000), now), false)
})

test('an empty tank has a valid zero reading', () => {
  const meshes = tanks()
  assert.ok(receive(meshes, topic, payload(0, 0), 0))
  expire(meshes, 1)
  assert.equal(meshes.get('TK-02').userData.stale, false)
  assert.equal(meshes.get('TK-02').userData.percent, 0)
})

// Keep the worked example in sync with the IFC fixture. This is not a schema validator.
test('the IFC example declares IsExternal on Wall A only', () => {
  const file = readFileSync(new URL('../public/examples/walls.ifc', import.meta.url), 'utf8')
  assert.match(file, /#27=IFCWALL\('2Jodc13OP5jfhpXdcVbyq5',\$,'Wall A'/)
  assert.match(file, /#37=IFCWALL\('2GKqyb3kf1xOUDXydPDj5Z',\$,'Wall B'/)
  assert.match(file, /#41=IFCPROPERTYSINGLEVALUE\('IsExternal',\$,IFCBOOLEAN\(\.T\.\)/)
  assert.match(file, /#42=IFCPROPERTYSET\(.*'Pset_WallCommon',\$,\(#41\)\)/)
  assert.match(file, /#43=IFCRELDEFINESBYPROPERTIES\(.*,\(#27\),#42\)/)
  assert.equal(file.match(/IFCRELDEFINESBYPROPERTIES/g)?.length, 1)
  const ids = new Set([...file.matchAll(/^#(\d+)=/gm)].map(m => m[1]))
  for (const [, ref] of file.matchAll(/#(\d+)\b/g)) assert.ok(ids.has(ref))
})
