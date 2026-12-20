import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { projects, skills } from '../src/content.js'
import { counts, buildNetwork, poseAt } from '../src/layout.js'
import { createCore } from '../src/core.js'
import { createNetwork, disposeGroup } from '../src/network.js'

test('both locales preserve technical names, project details and public source restrictions', () => {
  for (const ar of [true, false]) {
    const stack = skills(ar)
    assert.equal(stack.length, 4)
    assert.deepEqual(
      stack.map((s) => s[3]),
      skills(!ar).map((s) => s[3])
    )
    assert.deepEqual(
      projects(ar).map((p) => p.id),
      ['school', 'ingco', 'pos']
    )
    for (const p of projects(ar)) {
      assert.ok(p.title && p.solution && p.challenge && p.stack.length)
      assert.ok(p.intro && p.role && p.features.length === 3)
      assert.ok(p.flow.length === 3 && p.flow.every(([icon, name, note]) => icon && name && note))
      for (const shot of [p, p.extra].filter(Boolean)) {
        assert.ok(shot.caption && existsSync(new URL('../' + shot.image, import.meta.url)))
      }
      if (p.id === 'pos') {
        assert.equal(p.repo, 'https://github.com/RachidAwidah/pos_system')
      } else {
        assert.equal(Object.hasOwn(p, 'repo'), false)
        assert.doesNotMatch(JSON.stringify(p), /github\.com|githubusercontent\.com/i)
      }
    }
  }
})

test('links are unique, have no self loops and are canonical', () => {
  for (const width of [320, 759, 760, 1440]) {
    const { nodes } = counts(width)
    const { links } = buildNetwork(nodes)
    const seen = new Set()
    for (let i = 0; i < links.length; i += 2) {
      const a = links[i],
        b = links[i + 1]
      assert.ok(a < b)
      const key = a * nodes + b
      assert.equal(seen.has(key), false)
      seen.add(key)
    }
  }
})

test('portrait poses leave the headline clear and move to the opposite side in Arabic', () => {
  const stops = [0, 844, 1688, 3560]
  assert.ok(poseAt(0, stops, false, true).y < 0)
  assert.ok(poseAt(1688, stops, false, true).x > 0.35)
  assert.ok(poseAt(1688, stops, true, true).x < -0.35)
})

test('scene release disposes each shared resource once and removes the objects', () => {
  const { group } = createCore()
  group.add(createNetwork(390, {}))
  const released = new Map()
  group.traverse((object) => {
    for (const asset of [object.geometry, object.material]) {
      if (!asset || released.has(asset)) continue
      released.set(asset, 0)
      asset.addEventListener('dispose', () => released.set(asset, released.get(asset) + 1))
    }
  })
  assert.ok(released.size > 10)
  disposeGroup(group)
  assert.equal(group.children.length, 0)
  for (const count of released.values()) assert.equal(count, 1)
})
