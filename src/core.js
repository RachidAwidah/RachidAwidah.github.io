import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { randomStream } from './layout.js'

// A small panoramic studio of luminous strips for physical reflections.
export function studio(renderer) {
  const w = 256,
    h = 128
  const pixels = new Float32Array(w * h * 4)
  const bands = [
    [0.1, 0.4, 0.058, 0.3, [0.35, 3.8, 7.8]],
    [0.16, 0.55, 0.009, 0.4, [10, 20, 24]],
    [0.31, 0.26, 0.18, 0.024, [0.32, 1.3, 4]],
    [0.44, 0.56, 0.035, 0.23, [1, 0.38, 6]],
    [0.5, 0.7, 0.095, 0.032, [5, 1.2, 12]],
    [0.59, 0.41, 0.035, 0.22, [1.6, 2.4, 6]],
    [0.67, 0.43, 0.01, 0.26, [12, 20, 25]],
    [0.76, 0.34, 0.08, 0.08, [0.21, 0.48, 1.8]],
    [0.79, 0.66, 0.054, 0.11, [4.3, 1.8, 12]],
    [0.89, 0.63, 0.009, 0.33, [3, 13, 16]],
    [0.94, 0.59, 0.049, 0.18, [0.2, 2.9, 6.6]],
    [0.33, 0.87, 0.43, 0.014, [0.4, 6, 9]],
  ]
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u = x / w,
        v = y / h,
        i = (y * w + x) * 4
      pixels.set([0.002, 0.007, 0.029, 1], i)
      for (const [a, b, rx, ry, c] of bands) {
        const offset = u - a + (v - 0.5) * 0.11
        if (Math.abs(offset) < rx && Math.abs(v - b) < ry) {
          for (let j = 0; j < 3; j++) pixels[i + j] += c[j]
        }
      }
    }
  const map = new T.DataTexture(pixels, w, h, T.RGBAFormat, T.FloatType)
  map.mapping = T.EquirectangularReflectionMapping
  map.needsUpdate = true
  const pmrem = new T.PMREMGenerator(renderer)
  const target = pmrem.fromEquirectangular(map)
  map.dispose()
  pmrem.dispose()
  return target
}

function panel(a, b, c, rand) {
  const center = a.clone().add(b).add(c).divideScalar(3)
  const z = center.clone().normalize(),
    x = b.clone().sub(a).normalize()
  const y = z.clone().cross(x).normalize()
  const size = 0.865 + rand() * 0.058
  const triangle = [a, b, c].map((v) => {
    const d = v.clone().sub(center)
    return new T.Vector2(d.dot(x) * size, d.dot(y) * size)
  })
  const geometry = new T.ExtrudeGeometry(new T.Shape(triangle), {
    depth: 0.082,
    bevelSegments: 2,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    curveSegments: 1,
  })
  const lift = rand() > 0.86 ? 0.12 : 0.0
  geometry.applyMatrix4(new T.Matrix4().makeBasis(x, y, z).setPosition(center.addScaledVector(z, lift)))
  // A subtle dome across each plate bends the reflected light bars.
  const n = geometry.attributes.normal,
    p = geometry.attributes.position
  const normal = new T.Vector3(),
    radial = new T.Vector3()
  for (let i = 0; i < n.count; i++) {
    normal.fromBufferAttribute(n, i)
    if (normal.dot(z) > 0.96) {
      radial.fromBufferAttribute(p, i).normalize()
      normal.lerp(radial, 0.57).normalize()
      n.setXYZ(i, normal.x, normal.y, normal.z)
    }
  }
  return geometry
}

export function createCore() {
  const group = new T.Group(),
    rand = randomStream(341)
  const shell = new T.IcosahedronGeometry(1.37, 1)
  const positions = shell.getAttribute('position')
  const plates = []
  for (let i = 0; i < positions.count; i += 3) {
    const read = (n) => new T.Vector3().fromBufferAttribute(positions, i + n)
    plates.push(panel(read(0), read(1), read(2), rand))
  }
  shell.dispose()
  const shellMaterial = new T.MeshPhysicalMaterial({
    metalness: 0.93,
    roughness: 0.155,
    color: 0xa2c8e7,
    clearcoat: 1,
    clearcoatRoughness: 0.11,
    envMapIntensity: 0.46,
  })
  const casing = new T.Mesh(mergeGeometries(plates), shellMaterial)
  group.add(casing)
  plates.forEach((g) => g.dispose())
  const plasma = new T.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader: `
    varying vec3 v;
    void main(){
      v=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    varying vec3 v;
    uniform float time;
    void main(){
      vec3 n=normalize(v);
      float t=.5+.5*sin(n.x*3.1-n.y*1.6-time*.44);
      vec3 ink=mix(vec3(.48,.24,1.),vec3(.11,.88,1.),t);
      float flicker=.47+.53*pow(.5+.5*cos(n.y*13.+n.x*5.-time),3.);
      gl_FragColor=vec4(ink*flicker+vec3(.36,.43,.5)*pow(1.-abs(n.z),2.),1.);
    }`,
  })
  const inner = new T.Mesh(new T.IcosahedronGeometry(1.282, 3), plasma)
  group.add(inner)
  // A camera-facing halo behind the shell, without a full-frame bloom pass.
  const halo = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      varying vec2 v;
      void main(){
        v=uv-.5;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader: `
      varying vec2 v;
      void main(){
        float r=length(v);
        float a=smoothstep(.13,.22,r)*(1.-smoothstep(.405,.50,r));
        a*=exp(-max(0.,r-.21)*14.);
        vec3 col=mix(vec3(.12,.67,1.),vec3(.48,.16,1.),smoothstep(-.18,.18,v.x-v.y*.65));
        gl_FragColor=vec4(col,a*.5);
      }`,
  })
  group.add(new T.Mesh(new T.PlaneGeometry(6.6, 6.6), halo))
  return { group, plasma }
}
