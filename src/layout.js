export const counts = (width) =>
  width < 760 ? { nodes: 118, dust: 580, strands: 3 } : { nodes: 268, dust: 1900, strands: 5 }

export function randomStream(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// One shared position per vertex keeps edges attached through GPU deformation.
export function buildNetwork(n) {
  const rand = randomStream(913)
  const points = [],
    links = [],
    pairs = new Set()
  for (let i = 0; i < n; i++) {
    const theta = rand() * Math.PI * 2
    const radius = 1.84 + rand() ** 1.45 * 2.7
    const y = rand() * 2 - 1,
      r = Math.sqrt(1 - y * y)
    points.push(Math.cos(theta) * r * radius, y * radius * 0.88, Math.sin(theta) * r * radius * 0.82)
  }
  for (let i = 0; i < n; i++) {
    const near = []
    for (let j = 0; j < n; j++) {
      if (j === i) continue
      const d =
        (points[3 * i] - points[3 * j]) ** 2 +
        (points[3 * i + 1] - points[3 * j + 1]) ** 2 +
        (points[3 * i + 2] - points[3 * j + 2]) ** 2
      if (d < 2.8) near.push([d, j])
    }
    for (const [, j] of near.sort((a, b) => a[0] - b[0]).slice(0, 5)) {
      const a = Math.min(i, j),
        b = Math.max(i, j)
      if (!pairs.has(a * n + b)) links.push(a, b)
      pairs.add(a * n + b)
    }
  }
  return { points, links }
}

const positions = [
  { x: 0.229, y: 0, scale: 1, yaw: 0.14, pitch: -0.2, roll: 0.18, tilt: 0.05, alpha: 1 },
  { x: -0.267, y: -0.04, scale: 0.82, yaw: 1.55, pitch: 0.6, roll: -0.6, tilt: -0.37, alpha: 0.91 },
  { x: 0.37, y: 0.35, scale: 0.39, yaw: 3.2, pitch: -0.92, roll: 1.3, tilt: 0.4, alpha: 0.35 },
  { x: 0.264, y: 0.01, scale: 0.89, yaw: 5.25, pitch: 0.15, roll: 2.5, tilt: 0.05, alpha: 0.95 },
]
const mobile = [
  { x: 0, y: -0.212, scale: 0.56, alpha: 1 },
  { x: 0.35, y: 0.29, scale: 0.32, alpha: 0.46 },
  { x: 0.43, y: 0.276, scale: 0.215, alpha: 0.32 },
  { x: 0, y: 0.253, scale: 0.41, alpha: 0.88 },
]
export function poseAt(scroll, stops, rtl, narrow = false) {
  let i = 0
  while (i < 2 && scroll >= stops[i + 1]) i++
  const t = Math.max(0, Math.min(1, (scroll - stops[i]) / Math.max(1, stops[i + 1] - stops[i])))
  const k = t * t * (3 - 2 * t)
  const get = (j) => (narrow ? { ...positions[j], ...mobile[j] } : positions[j])
  const a = get(i),
    b = get(i + 1),
    result = {}
  for (const key of Object.keys(a)) result[key] = a[key] + (b[key] - a[key]) * k
  if (rtl) result.x = -result.x
  return result
}
