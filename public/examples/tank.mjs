// Input: decoded MQTT topic and UTF-8 payload. Times are Unix milliseconds.
export const ttl = 10_000

export function receive(meshes, topic, payload, now) {
  let reading
  try {
    reading = JSON.parse(payload)
  } catch {
    return false
  }
  const { asset, percent, measuredAt } = reading ?? {}
  const mesh = meshes.get(asset)
  if (!mesh || topic !== `demo/${asset}/level`) return false
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) return false
  const last = mesh.userData.measuredAt ?? -Infinity
  if (!Number.isSafeInteger(measuredAt) || measuredAt > now ||
      now - measuredAt >= ttl || measuredAt <= last) return false

  // The liquid is a unit-height cylinder with its origin at the centre.
  mesh.scale.y = percent / 100
  mesh.position.y = mesh.scale.y / 2
  mesh.userData.measuredAt = measuredAt
  mesh.userData.percent = percent
  mesh.userData.stale = false
  mesh.visible = percent > 0
  return true
}

// Call even when no messages arrive. Keep the last reading for diagnostics.
export function expire(meshes, now) {
  for (const mesh of meshes.values()) {
    const time = mesh.userData.measuredAt
    mesh.userData.stale = time == null || now - time >= ttl
    if (mesh.userData.stale) mesh.visible = false
  }
}

// A repeatable simulation. No broker or clock required.
export function scenario(meshes, seconds) {
  const start = 1_800_000_000_000
  const topic = 'demo/TK-02/level'
  const first = JSON.stringify({ asset: 'TK-02', percent: 68, measuredAt: start })
  receive(meshes, topic, first, start)
  const now = start + seconds * 1000
  if (seconds >= 11) {
    const next = JSON.stringify({ asset: 'TK-02', percent: 42, measuredAt: start + 11_000 })
    receive(meshes, topic, next, now)
    receive(meshes, topic, first, now) // Delayed replay
  }
  expire(meshes, now)
}
