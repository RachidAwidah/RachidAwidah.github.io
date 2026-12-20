import * as T from 'three'
import { counts, buildNetwork, randomStream } from './layout.js'

const vertex = `
  uniform float time, scale, aspect, intensity;
  uniform vec2 pointer;
  varying float lum;
  varying vec3 hue;
  varying float hit;
  void main(){
    vec3 p=position;
    float t=time*.36;
    p+=.068*vec3(sin(p.z*2.+t),cos(p.x*2.7+t*.74),sin(p.y*3.+t));
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
    vec2 d=(pointer-clip.xy/clip.w)*vec2(aspect,1.);
    float r=length(d);
    hit=exp(-r*r*9.);
    clip.xy+=vec2(d.x/aspect,d.y)*hit*(.36+.14*sin(time*2.5-r*16.))*clip.w;
    gl_Position=clip;
    float seed=fract(sin(dot(position,vec3(3.43,7.31,5.51)))*341.75);
    float pulse=.5+.5*cos(3.5*p.x-1.6*p.z-time*1.35);
    float violet=smoothstep(-1.6,1.6,p.x*.75-p.y*.81+.56*sin(t));
    hue=mix(vec3(.16,.88,1.),vec3(.60,.38,1.),violet);
    hue=mix(hue,vec3(.79,.94,1.),hit*.9);
    float depth=clamp(12./clip.w,.55,1.4);
    #ifdef NODE
      float bright=pow(seed,5.);
      gl_PointSize=(8.+bright*32.+hit*18.)*scale*depth;
      lum=(.56+.33*pulse+.18*seed+hit)*intensity;
    #elif defined(DUST)
      gl_PointSize=(1.+seed*2.7+hit*2.)*scale;
      lum=(.12+pow(seed,4.)*.64+.12*pulse)*intensity;
    #else
      lum=(.034+.122*pulse+.072*seed+.45*hit)*depth*intensity;
    #endif
  }`
const fragment = `
  varying float lum;
  varying vec3 hue;
  varying float hit;
  void main(){
    float opacity=lum;
    vec3 col=hue;
    #ifdef NODE
      float r=length(gl_PointCoord-.5)*2.;
      float core=1.-smoothstep(.10,.21,r);
      opacity*=core+exp(-4.2*r)*.78;
      col+=core*vec3(.47,.35,.3);
    #elif defined(DUST)
      opacity*=1.-smoothstep(.12,.5,length(gl_PointCoord-.5));
    #endif
    gl_FragColor=vec4(col,opacity);
  }`

export function createNetwork(width, uniforms) {
  const group = new T.Group()
  const rand = randomStream(781)
  const sizes = counts(width)
  const { points, links } = buildNetwork(sizes.nodes)
  function material(flag) {
    return new T.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      defines: { [flag]: 1 },
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  }
  function geometry(values) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(values, 3))
    return geo
  }
  const edges = geometry(points)
  edges.setIndex(links)
  const line = material('EDGE')
  group.add(new T.LineSegments(edges, line), new T.Points(geometry(points), material('NODE')))
  const dust = []
  for (let i = 0; i < sizes.dust; i++) {
    const a = rand() * Math.PI * 2,
      r = 1.6 + 7.7 * rand() ** 1.6
    dust.push(r * Math.cos(a), r * Math.sin(a) * 0.78, (rand() - 0.5) * 6)
  }
  const flecks = material('DUST')
  group.add(new T.Points(geometry(dust), flecks))
  // Fine, broken trajectories; only their bright anchors receive a halo.
  const orbits = [],
    markers = []
  for (let k = 0; k < sizes.strands; k++) {
    const tilt = [0.49, 0.54, -0.84, 0.93, -0.33][k]
    const path = (t) => {
      const u = (2.5 + 0.23 * k) * Math.cos(t),
        v = (0.81 + 0.12 * k) * Math.sin(t)
      return [
        u * Math.cos(tilt) - v * Math.sin(tilt),
        u * Math.sin(tilt) + v * Math.cos(tilt),
        2.02 * Math.sin(t),
      ]
    }
    for (let i = 0; i < 192; i++) {
      const theta = (i * Math.PI) / 96
      if ((i + 7 * k) % 77 < 60) orbits.push(...path(theta), ...path(theta + Math.PI / 96))
      if (i % 27 === 0) markers.push(...path(theta))
    }
  }
  group.add(
    new T.LineSegments(geometry(orbits), line),
    new T.Points(geometry(markers), material('NODE'))
  )
  return group
}

export function disposeGroup(group) {
  const materials = new Set(),
    geometries = new Set()
  group.traverse((o) => {
    if (o.geometry) geometries.add(o.geometry)
    if (o.material) materials.add(o.material)
  })
  materials.forEach((m) => m.dispose())
  geometries.forEach((g) => g.dispose())
  group.clear()
}
