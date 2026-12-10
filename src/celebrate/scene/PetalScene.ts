import * as THREE from 'three'

/* Gold leaf in several bright shades. */
const LIGHTS = ['#C9A253', '#D9B566', '#E2C27A', '#BF953F', '#D4AE5E', '#E8CD8A', '#C9A253', '#B8892E']

const vertex = /* glsl */ `
  attribute vec3 aScatter;
  attribute vec3 aCross;
  attribute vec3 aMono;
  attribute vec3 aField;
  attribute vec3 aColor;
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uT1;
  uniform float uT2;
  uniform float uT3;
  uniform float uPR;
  uniform float uSize;
  uniform float uFieldH;

  varying vec3 vColor;
  varying float vSeed;
  varying float vPetal;
  varying float vForm;

  float ease(float x) {
    return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
  }
  float stag(float u, float s) {
    return ease(clamp(u * 1.6 - s * 0.6, 0.0, 1.0));
  }
  mat2 rot(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float s = aSeed;
    float p1 = stag(uT1, s);
    float p2 = stag(uT2, s);
    float p3 = stag(uT3, s);

    vec3 sc = aScatter;
    sc.xz = rot(uTime * 0.12) * sc.xz;

    vec3 cr = aCross + vec3(sin(uTime * 1.3 + s * 40.0), cos(uTime * 1.1 + s * 30.0), 0.0) * 0.012;
    vec3 mo = aMono + vec3(sin(uTime * 1.2 + s * 50.0), cos(uTime + s * 20.0), 0.0) * 0.01;

    vec3 f = aField;
    float fall = 0.08 + fract(s * 7.13) * 0.12;
    f.y = mod(f.y - uTime * fall + uFieldH * 0.5, uFieldH) - uFieldH * 0.5;
    f.x += sin(uTime * 0.5 + s * 20.0) * 0.35;
    f.z += cos(uTime * 0.4 + s * 12.0) * 0.3;

    vec3 pos = mix(sc, cr, p1);
    pos = mix(pos, mo, p2);
    pos = mix(pos, f, p3);

    // a graceful swirl while shapes change
    float sw = p1 * (1.0 - p1) + p2 * (1.0 - p2) + p3 * (1.0 - p3) * 1.6;
    pos.xy = rot(sw * 3.0 * (s - 0.5)) * pos.xy;
    pos.z += sw * sin(s * 30.0) * 1.4;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float tw = 0.82 + 0.18 * sin(uTime * 3.0 + s * 50.0);
    float keep = step(fract(s * 13.7), 0.07);
    float size = aSize * uSize * tw * mix(1.0, keep * 1.1, p3);
    gl_PointSize = size * uPR * (10.0 / -mv.z);

    vColor = aColor;
    vSeed = s;
    vPetal = p3;
    vForm = max(p1, p2) * (1.0 - p3);
  }
`

const fragment = /* glsl */ `
  uniform float uTime;
  varying vec3 vColor;
  varying float vSeed;
  varying float vPetal;
  varying float vForm;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r = vSeed * 6.2831 + uTime * (0.3 + vSeed * 0.6);
    float c = cos(r), s = sin(r);
    vec2 q = mat2(c, -s, s, c) * uv;
    float d = length(q);

    // crisp gold leaf with a warm highlight; after the burst, a few slow glints
    float a = smoothstep(0.5, 0.32, d);
    if (a < 0.01) discard;
    vec3 col = mix(vColor, vec3(1.0, 0.95, 0.8), smoothstep(0.25, 0.0, d) * 0.6);
    // loose dust is faint; the formed shapes are solid gold
    gl_FragColor = vec4(col, a * mix(0.35, 1.0, vForm) * mix(1.0, 0.75, vPetal));
  }
`

type Tween = { key: 'uT1' | 'uT2' | 'uT3'; from: number; to: number; start: number; dur: number }

function shuffle<T>(a: T[]) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Draws a shape on a 2D canvas and returns `n` points spread over its ink. */
function sample(draw: (ctx: CanvasRenderingContext2D, size: number) => void, n: number, scale: number, lift: number) {
  const size = 320
  const cv = document.createElement('canvas')
  cv.width = cv.height = size
  const ctx = cv.getContext('2d')!
  ctx.fillStyle = '#fff'
  draw(ctx, size)
  const data = ctx.getImageData(0, 0, size, size).data
  const pts: [number, number][] = []
  for (let y = 0; y < size; y += 1)
    for (let x = 0; x < size; x += 1) if (data[(y * size + x) * 4 + 3] > 120) pts.push([x, y])
  shuffle(pts)
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const [px, py] = pts.length ? pts[i % pts.length] : [size / 2, size / 2]
    out[i * 3] = (px / size - 0.5) * scale + (Math.random() - 0.5) * 0.008
    out[i * 3 + 1] = -(py / size - 0.5) * scale + lift
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.12
  }
  return out
}

export class PetalScene {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera: THREE.PerspectiveCamera
  private material!: THREE.ShaderMaterial
  private points!: THREE.Points
  private tweens: Tween[] = []
  private raf = 0
  private disposed = false
  private active = true
  private clock = new THREE.Clock()
  private pointer = { x: 0, y: 0 }
  private onResize = () => this.resize()
  private onPointer = (e: PointerEvent) => {
    this.pointer.x = e.clientX / window.innerWidth - 0.5
    this.pointer.y = e.clientY / window.innerHeight - 0.5
  }

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' })
    this.renderer.setClearColor(0x000000, 0)
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50)
    this.camera.position.set(0, 0, 10)
    this.resize()
    window.addEventListener('resize', this.onResize)
    window.addEventListener('pointermove', this.onPointer, { passive: true })
  }

  /** Visible width of the z=0 plane, in world units. */
  private viewWidth() {
    const h = 2 * this.camera.position.z * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    return { w: h * this.camera.aspect, h }
  }

  async build() {
    await document.fonts?.load('200px "Parisienne"').catch(() => undefined)
    if (this.disposed) return
    const mobile = window.innerWidth < 760
    const n = mobile ? 5200 : 9000
    const { w, h } = this.viewWidth()
    const shape = Math.min(w * 0.86, 4.6)
    const lift = h * 0.13

    const cross = sample(
      (ctx, s) => {
        const u = s / 320
        ctx.fillRect(140 * u, 18 * u, 40 * u, 284 * u)
        ctx.fillRect(66 * u, 84 * u, 188 * u, 40 * u)
      },
      n,
      shape * 0.95,
      lift,
    )

    const mono = sample(
      (ctx, s) => {
        let fs = 200
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        do {
          ctx.font = `${fs}px Parisienne, cursive`
          fs -= 6
        } while (ctx.measureText('A&N').width > s * 0.9 && fs > 40)
        ctx.fillText('A&N', s / 2, s * 0.52)
      },
      n,
      shape,
      lift,
    )

    const scatter = new Float32Array(n * 3)
    const field = new Float32Array(n * 3)
    const colour = new Float32Array(n * 3)
    const seed = new Float32Array(n)
    const sizes = new Float32Array(n)
    const c = new THREE.Color()
    const fieldH = h * 1.4
    for (let i = 0; i < n; i++) {
      const r = 5 + Math.random() * 5
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      scatter.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.7, r * Math.cos(ph) - 3], i * 3)
      field.set([(Math.random() - 0.5) * w * 1.5, (Math.random() - 0.5) * fieldH, -4 + Math.random() * 6], i * 3)
      c.set(LIGHTS[i % LIGHTS.length])
      colour.set([c.r, c.g, c.b], i * 3)
      seed[i] = Math.random()
      sizes[i] = 0.6 + Math.random() * 0.8
    }

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(scatter.slice(), 3))
    g.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3))
    g.setAttribute('aCross', new THREE.BufferAttribute(cross, 3))
    g.setAttribute('aMono', new THREE.BufferAttribute(mono, 3))
    g.setAttribute('aField', new THREE.BufferAttribute(field, 3))
    g.setAttribute('aColor', new THREE.BufferAttribute(colour, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    g.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100)

    this.material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uT1: { value: 0 },
        uT2: { value: 0 },
        uT3: { value: 0 },
        uPR: { value: this.renderer.getPixelRatio() },
        uSize: { value: mobile ? 3.6 : 4.4 },
        uFieldH: { value: fieldH },
      },
    })
    this.points = new THREE.Points(g, this.material)
    this.scene.add(this.points)
    this.loop()
  }

  private tween(key: Tween['key'], to: number, dur: number) {
    const from = this.material.uniforms[key].value as number
    this.tweens = this.tweens.filter((t) => t.key !== key)
    this.tweens.push({ key, from, to, start: this.clock.getElapsedTime(), dur })
  }

  formCross(dur = 2.6) {
    if (!this.material) return
    this.tween('uT1', 1, dur)
  }
  formMonogram(dur = 2.6) {
    if (!this.material) return
    this.tween('uT2', 1, dur)
  }
  burst(dur = 2.6) {
    if (!this.material) return
    this.tween('uT3', 1, dur)
  }

  setActive(on: boolean) {
    if (on === this.active) return
    this.active = on
    if (on) this.loop()
  }

  private resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    if (this.material) this.material.uniforms.uPR.value = this.renderer.getPixelRatio()
  }

  private loop = () => {
    cancelAnimationFrame(this.raf)
    if (!this.active || this.disposed || !this.material) return
    this.raf = requestAnimationFrame(this.loop)
    if (document.hidden) return
    const t = this.clock.getElapsedTime()
    const u = this.material.uniforms
    u.uTime.value = t
    this.tweens = this.tweens.filter((tw) => {
      const k = Math.min(1, (t - tw.start) / tw.dur)
      u[tw.key].value = tw.from + (tw.to - tw.from) * k
      return k < 1
    })
    // gentle drift that follows the pointer
    this.camera.position.x += (this.pointer.x * 1.2 + Math.sin(t * 0.2) * 0.3 - this.camera.position.x) * 0.04
    this.camera.position.y += (-this.pointer.y * 0.8 - this.camera.position.y) * 0.04
    this.camera.lookAt(0, 0, 0)
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.onResize)
    window.removeEventListener('pointermove', this.onPointer)
    this.points?.geometry.dispose()
    this.material?.dispose()
    this.renderer.dispose()
  }
}
