import * as T from 'three'
import { createCore, studio } from './core.js'
import { createNetwork, disposeGroup } from './network.js'
import { poseAt } from './layout.js'

export function startScene(canvas, toggle) {
  const root = document.documentElement
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const clean = new AbortController()
  const listen = (target, type, fn) =>
    target.addEventListener(type, fn, { signal: clean.signal, passive: true })
  const sections = [...document.querySelectorAll('main>section')]
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  if (
    !context ||
    !(
      context.getExtension('EXT_color_buffer_float') ||
      context.getExtension('EXT_color_buffer_half_float')
    )
  ) {
    root.dataset.scene = 'fallback'
    toggle.hidden = true
    return () => {}
  }
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.78
  const scene = new T.Scene()
  scene.environmentIntensity = 0.72
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 65)
  let studioMap
  try {
    studioMap = studio(renderer)
  } catch (error) {
    renderer.dispose()
    throw error
  }
  scene.environment = studioMap.texture
  const assembly = new T.Group()
  const core = createCore()
  assembly.add(core.group)
  scene.add(assembly)
  scene.add(new T.HemisphereLight(0xbdeeff, 0x170b42, 0.83))
  const pointer = new T.Vector2(-8, -8),
    cursor = pointer.clone()
  const uniforms = {
    time: { value: 0 },
    scale: { value: 1 },
    aspect: { value: 1 },
    pointer: { value: pointer },
    intensity: { value: 1 },
  }
  const aim = new T.Vector2(),
    parallax = new T.Vector2()
  let network,
    stops,
    narrow,
    width,
    height,
    compact,
    ratio,
    time = 0,
    frameId = 0,
    previous = 0
  let paused = motion.matches || toggle.getAttribute('aria-pressed') === 'true'
  let ended = false,
    blocked = !!document.querySelector('dialog[open], #study:not([hidden])'),
    slow = 0,
    fast = 0
  let position = scrollY,
    dirty = true,
    focus = 0
  function ratioLimit() {
    return Math.min(devicePixelRatio, compact ? 1.35 : 1.55, Math.sqrt(2350000 / (width * height)))
  }
  function resolution(dpr) {
    ratio = dpr
    renderer.setDrawingBufferSize(width, height, ratio)
    uniforms.scale.value = ratio * (compact ? 0.75 : 1)
  }
  function resize() {
    width = Math.max(1, innerWidth)
    height = Math.max(1, innerHeight)
    narrow = width < 760 && (width < 540 || height > 500)
    camera.aspect = uniforms.aspect.value = width / height
    camera.updateProjectionMatrix()
    const useSmallNetwork = width < 760
    if (compact !== useSmallNetwork) {
      compact = useSmallNetwork
      if (network) {
        assembly.remove(network)
        disposeGroup(network)
      }
      network = createNetwork(width, uniforms)
      assembly.add(network)
    }
    resolution(Math.min(ratio || Infinity, ratioLimit()))
    measure()
  }
  function measure() {
    const last = Math.max(0, root.scrollHeight - height)
    stops = sections.map((s, i) => (i === 3 ? last : Math.max(0, s.offsetTop)))
    invalidate()
  }
  function budget(dt) {
    if (dt > 0.022) {
      slow++
      fast = 0
    } else {
      fast++
      slow = Math.max(0, slow - 1)
    }
    if (slow >= 20) {
      if (ratio > 0.72) resolution(Math.max(0.72, ratio * 0.82))
      slow = 0
    } else if (fast >= 240) {
      if (ratio < ratioLimit() - 0.04) resolution(Math.min(ratioLimit(), ratio + 0.08))
      fast = 0
    }
  }
  function draw(stamp) {
    frameId = 0
    if (ended || document.hidden || blocked) return
    const dt = previous ? Math.min(0.08, (stamp - previous) * 0.001) : 0.016
    previous = stamp
    if (!paused) {
      budget(dt)
      time += dt
    }
    const k = paused ? 1 : 1 - Math.exp(-dt * 12)
    position += (scrollY - position) * k
    if (Math.abs(position - scrollY) < 0.35) position = scrollY
    const pose = poseAt(position, stops, root.dir === 'rtl', narrow)
    const viewHeight = 24 * Math.tan((camera.fov * Math.PI) / 360)
    focus += (Number(root.dataset.focus || 0) - focus) * k
    const fit = narrow ? Math.min(1, camera.aspect / 0.46) : Math.min(1.22, camera.aspect / 1.35)
    assembly.scale.setScalar(pose.scale * fit)
    assembly.position.set(pose.x * viewHeight * camera.aspect, pose.y * viewHeight, 0)
    core.group.rotation.set(
      pose.pitch + 0.09 * Math.sin(time * 0.4),
      pose.yaw + time * 0.085 + focus * 0.32,
      pose.roll + 0.05 * time
    )
    network.rotation.set(
      pose.tilt + Math.sin(time * 0.19) * 0.09,
      0.03 * time + pose.yaw * 0.2,
      pose.roll * 0.24
    )
    pointer.lerp(cursor, k)
    parallax.lerp(aim, k)
    camera.position.set(parallax.x * 0.9 + pose.tilt * 1.1, parallax.y * 0.6 + pose.pitch * 0.25, 12)
    camera.lookAt(0, 0, 0)
    uniforms.time.value = core.plasma.uniforms.time.value = time
    uniforms.intensity.value = pose.alpha
    try {
      renderer.render(scene, camera)
    } catch (error) {
      console.warn('3D rendering stopped', error)
      fallback()
      return
    }
    if (dirty) {
      root.dataset.scene = 'ready'
      dirty = false
    }
    if (!paused || position !== scrollY) invalidate()
  }
  function invalidate() {
    if (!ended && !frameId && !document.hidden && !blocked) frameId = requestAnimationFrame(draw)
  }
  function reset() {
    aim.set(0, 0)
    cursor.set(-8, -8)
    pointer.copy(cursor)
  }
  function pause(value) {
    paused = value
    toggle.setAttribute('aria-pressed', String(paused))
    previous = 0
    reset()
    invalidate()
  }
  function visibility() {
    cancelAnimationFrame(frameId)
    frameId = 0
    previous = 0
    invalidate()
  }
  function fallback() {
    dispose()
    root.dataset.scene = 'fallback'
    toggle.hidden = true
  }
  function dispose() {
    if (ended) return
    ended = true
    cancelAnimationFrame(frameId)
    clean.abort()
    observer.disconnect()
    disposeGroup(scene)
    scene.environment = null
    studioMap.dispose()
    renderer.dispose()
    root.dataset.scene = 'disposed'
  }
  const observer = new ResizeObserver(measure)
  sections.forEach((section) => observer.observe(section))
  listen(window, 'resize', resize)
  listen(window, 'scroll', invalidate)
  listen(window, 'pointermove', (ev) => {
    if (paused || ev.pointerType === 'touch') return
    const x = (ev.clientX / width) * 2 - 1,
      y = 1 - (ev.clientY / height) * 2
    if (cursor.x === -8) pointer.set(x, y)
    cursor.set(x, y)
    aim.set(x, y)
  })
  listen(document.documentElement, 'pointerleave', reset)
  listen(document, 'visibilitychange', visibility)
  listen(document, 'mesh-layout', measure)
  listen(document, 'mesh-dialog', () => {
    blocked = !!document.querySelector('dialog[open], #study:not([hidden])')
    visibility()
  })
  listen(toggle, 'click', () => pause(!paused))
  listen(motion, 'change', () => pause(motion.matches))
  listen(canvas, 'webglcontextlost', fallback)
  toggle.hidden = false
  pause(paused)
  resize()
  return dispose
}
