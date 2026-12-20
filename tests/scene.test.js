import { test } from 'node:test'
import assert from 'node:assert/strict'
import { poseAt, counts, buildNetwork } from '../src/layout.js'
test('mobile reduces vertices and links, network data is stable', () => {
  const sizes = [counts(390), counts(1440)]
  const [small, large] = sizes.map((s) => buildNetwork(s.nodes))
  assert.ok(sizes[0].dust < sizes[1].dust && small.points.length < large.points.length)
  assert.ok(small.links.length < large.links.length && small.links.length > 0)
  assert.deepEqual(small, buildNetwork(sizes[0].nodes))
  for (const g of [small, large]) {
    assert.ok(g.links.every((i) => i >= 0 && i < g.points.length / 3))
    assert.ok(g.points.every(Number.isFinite))
  }
})
test('section movement clamps, interpolates continuously and mirrors', () => {
  const stops = [0, 800, 1710, 2560]
  assert.deepEqual(poseAt(-3, stops, false), poseAt(0, stops, false))
  assert.deepEqual(poseAt(4560, stops, true), poseAt(2560, stops, true))
  for (const t of stops) {
    const l = poseAt(t, stops, false),
      r = poseAt(t, stops, true)
    assert.equal(l.x, -r.x)
    assert.ok(l.scale > 0)
    assert.ok(Math.abs(l.yaw - poseAt(t + 1, stops, false).yaw) < 0.01)
  }
  assert.notEqual(poseAt(200, stops, false).yaw, poseAt(600, stops, false).yaw)
})
