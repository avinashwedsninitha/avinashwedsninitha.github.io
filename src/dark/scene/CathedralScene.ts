import * as THREE from 'three'

/*
 * A cathedral drawn in lines of gold light. The camera glides down the nave
 * towards the altar, where drifting light gathers into a cross and then the
 * couple's monogram. Opening the invitation flies the camera through the
 * light; afterwards the building is gone, and gold dust and twinkling
 * glints keep floating behind the page.
 */

const GOLD = new THREE.Color('#d9b566')
const NAVE_W = 2.4 // half-width of the nave
const FLOOR = -1.6
const SPRING = 0.6 // where the big arches start to curve
const BAY = 3 // distance between arches
const BAYS = 11
const ALTAR_Z = -27
const SHAPES_Z = -25.2
/** where the glide down the aisle stops: a few steps from the altar */
const END_Z = -17

type V = THREE.Vector3
type Tween = { key: 'uT1' | 'uT2' | 'uT3'; from: number; to: number; start: number; dur: number }
type Mode = 'intro' | 'fly' | 'dust'

/** A pointed (gothic) arch spanning -w..w in (u, y), springing at y = sy. */
function pointed(w: number, r: number, sy: number, steps = 18): [number, number][] {
  const out: [number, number][] = []
  const ta = Math.acos((w - r) / r)
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI + (ta - Math.PI) * (i / steps)
    out.push([-w + r + r * Math.cos(a), sy + r * Math.sin(a)])
  }
  for (let i = 1; i <= steps; i++) {
    const a = Math.PI - ta + (0 - (Math.PI - ta)) * (i / steps)
    out.push([w - r + r * Math.cos(a), sy + r * Math.sin(a)])
  }
  return out
}

function quad(a: V, c: V, b: V, steps = 20): V[] {
  const out: V[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const m = 1 - t
    out.push(
      new THREE.Vector3(
        m * m * a.x + 2 * m * t * c.x + t * t * b.x,
        m * m * a.y + 2 * m * t * c.y + t * t * b.y,
        m * m * a.z + 2 * m * t * c.z + t * t * b.z,
      ),
    )
  }
  return out
}

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)

const circle = (cx: number, cy: number, z: number, r: number, steps = 40) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = (i / steps) * Math.PI * 2
    return v(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z)
  })

const ROSE = { y: 4.6, r: 0.72 }
const TABLE_Z = ALTAR_Z + 1.1
const STEP_TOP = FLOOR + 0.6
/** where the candle flames burn (two great candlesticks and six on the altar) */
const FLAMES: V[] = []

/** The altar end, like an old cathedral: rose window, lancets, reredos, altar, candles, rail. */
function sanctuary(main: V[][], faint: V[][]) {
  FLAMES.length = 0
  const z = ALTAR_Z
  // the great east window: a tall pointed arch holding two lancets and a rose
  const lancet = pointed(1.6, 2.2, 3.6, 28)
  const wall = [v(-1.6, -0.2, z), ...lancet.map(([u, y]) => v(u, y, z)), v(1.6, -0.2, z)]
  main.push([...wall, wall[0]])
  main.push(pointed(1.45, 2.05, 3.6, 28).map(([u, y]) => v(u, y, z)))
  for (const s of [-1, 1]) {
    const sub = pointed(0.66, 0.95, 2.9, 14).map(([u, y]) => v(s * 0.8 + u, y, z))
    main.push([v(s * 0.8 - 0.66, -0.2, z), ...sub, v(s * 0.8 + 0.66, -0.2, z)])
    // stained-glass panes: little lights in each lancet
    for (let y = 0.4; y < 2.9; y += 0.7) faint.push(circle(s * 0.8, y, z, 0.16, 14))
  }
  main.push([v(0, -0.2, z), v(0, ROSE.y - ROSE.r, z)])

  // the rose window: rim, inner ring, twelve spokes and a ring of petals
  main.push(circle(0, ROSE.y, z, ROSE.r, 56))
  main.push(circle(0, ROSE.y, z, ROSE.r * 0.88, 56))
  main.push(circle(0, ROSE.y, z, ROSE.r * 0.3, 24))
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    main.push([v(Math.cos(a) * ROSE.r * 0.3, ROSE.y + Math.sin(a) * ROSE.r * 0.3, z), v(Math.cos(a) * ROSE.r * 0.88, ROSE.y + Math.sin(a) * ROSE.r * 0.88, z)])
    const b = a + Math.PI / 12
    main.push(circle(Math.cos(b) * ROSE.r * 0.62, ROSE.y + Math.sin(b) * ROSE.r * 0.62, z, ROSE.r * 0.13, 14))
  }

  // the reredos: a carved screen of small arches either side of the window
  for (const s of [-1, 1]) {
    for (let k = 0; k < 2; k++) {
      const cx = s * (1.95 + k * 0.5)
      const niche = pointed(0.2, 0.3, 0.9 - k * 0.25, 10).map(([u, y]) => v(cx + u, y, z + 0.05))
      main.push([v(cx - 0.2, -0.3, z + 0.05), ...niche, v(cx + 0.2, -0.3, z + 0.05)])
      // a pinnacle on top
      const top = Math.max(...niche.map((p) => p.y))
      faint.push([v(cx, top, z + 0.05), v(cx, top + 0.45, z + 0.05)])
    }
  }
  faint.push([v(-2.85, -0.3, z + 0.05), v(2.85, -0.3, z + 0.05)])

  // steps up to the altar
  for (let k = 0; k < 3; k++) {
    const zz = z + 3 - k * 0.45
    const y = FLOOR + k * 0.2
    faint.push([v(-2.3 + k * 0.2, y, zz), v(2.3 - k * 0.2, y, zz)])
    faint.push([v(-2.3 + k * 0.2, y + 0.2, zz), v(2.3 - k * 0.2, y + 0.2, zz)])
  }

  // the altar: a table with a frontal of three arches and a cross
  const tz = TABLE_Z
  const top = STEP_TOP + 1.0
  main.push([v(-1.15, STEP_TOP, tz), v(-1.15, top, tz), v(1.15, top, tz), v(1.15, STEP_TOP, tz)])
  main.push([v(-1.3, top, tz + 0.08), v(1.3, top, tz + 0.08)])
  main.push([v(-1.3, top + 0.06, tz + 0.08), v(1.3, top + 0.06, tz + 0.08)])
  for (const cx of [-0.7, 0, 0.7]) {
    const a = pointed(0.26, 0.38, STEP_TOP + 0.45, 10).map(([u, y]) => v(cx + u, y, tz + 0.02))
    faint.push([v(cx - 0.26, STEP_TOP + 0.1, tz + 0.02), ...a, v(cx + 0.26, STEP_TOP + 0.1, tz + 0.02)])
  }
  main.push([v(0, STEP_TOP + 0.25, tz + 0.03), v(0, STEP_TOP + 0.85, tz + 0.03)])
  main.push([v(-0.17, STEP_TOP + 0.68, tz + 0.03), v(0.17, STEP_TOP + 0.68, tz + 0.03)])
  // six candles on the altar
  for (const cx of [-0.95, -0.62, -0.3, 0.3, 0.62, 0.95]) {
    const h = 0.32 + (0.95 - Math.abs(cx)) * 0.12
    main.push([v(cx, top + 0.06, tz), v(cx, top + 0.06 + h, tz)])
    FLAMES.push(v(cx, top + 0.14 + h, tz))
  }

  // two great candlesticks on the floor before the altar
  for (const s of [-1, 1]) {
    const cx = s * 1.95
    const cz = tz + 1.1
    main.push([v(cx - 0.22, STEP_TOP, cz), v(cx, STEP_TOP + 0.2, cz), v(cx + 0.22, STEP_TOP, cz)])
    main.push([v(cx, STEP_TOP + 0.2, cz), v(cx, STEP_TOP + 1.9, cz)])
    for (const y of [0.55, 1.1, 1.6]) main.push(circle(cx, STEP_TOP + y, cz, 0.07, 10))
    main.push([v(cx - 0.14, STEP_TOP + 1.9, cz), v(cx + 0.14, STEP_TOP + 1.9, cz)])
    main.push([v(cx, STEP_TOP + 1.9, cz), v(cx, STEP_TOP + 2.25, cz)])
    FLAMES.push(v(cx, STEP_TOP + 2.36, cz))
  }

  // the altar rail, open in the middle
  const rz = z + 3.6
  for (const s of [-1, 1]) {
    faint.push([v(s * 0.55, FLOOR + 0.75, rz), v(s * 2.3, FLOOR + 0.75, rz)])
    faint.push([v(s * 0.55, FLOOR + 0.05, rz), v(s * 2.3, FLOOR + 0.05, rz)])
    for (let x = 0.55; x <= 2.31; x += 0.25) faint.push([v(s * x, FLOOR + 0.05, rz), v(s * x, FLOOR + 0.75, rz)])
  }
}

/** Every line of the building, as polylines. */
function building() {
  const main: V[][] = []
  const faint: V[][] = []
  const r = NAVE_W * 1.2
  const apex = pointed(NAVE_W, r, SPRING)
  const apexY = Math.max(...apex.map((p) => p[1]))

  for (let i = 0; i < BAYS; i++) {
    const z = 6 - i * BAY
    // transverse arch with an inner moulding
    main.push(apex.map(([u, y]) => v(u, y, z)))
    main.push(pointed(NAVE_W - 0.16, r - 0.16, SPRING).map(([u, y]) => v(u, y, z)))
    // clustered columns
    for (const s of [-1, 1]) {
      main.push([v(s * NAVE_W, FLOOR, z), v(s * NAVE_W, SPRING, z)])
      main.push([v(s * (NAVE_W + 0.14), FLOOR, z), v(s * (NAVE_W + 0.14), SPRING + 0.1, z)])
    }
    if (i === BAYS - 1) break
    const zn = z - BAY
    const zm = z - BAY / 2
    for (const s of [-1, 1]) {
      const x = s * NAVE_W
      // side arcade
      main.push(pointed(BAY / 2 - 0.05, BAY * 0.36, -0.3).map(([u, y]) => v(x, y, zm + u)))
      // clerestory lancet window
      const win = pointed(0.32, 0.45, 2.3, 10).map(([u, y]) => v(x, y, zm + u))
      main.push([v(x, 1.2, zm - 0.32), ...win, v(x, 1.2, zm + 0.32), v(x, 1.2, zm - 0.32)])
      faint.push([v(x, 1.2, zm), v(x, 2.55, zm)])
      // diagonal vault ribs
      main.push(quad(v(x, SPRING, z), v(0, apexY + 0.55, zm), v(-x, SPRING, zn)))
    }
    // ridge
    main.push([v(0, apexY, z), v(0, apexY, zn)])
    // floor
    faint.push([v(-NAVE_W, FLOOR, z), v(NAVE_W, FLOOR, z)])
  }
  for (let x = -NAVE_W; x <= NAVE_W + 0.01; x += 0.8) faint.push([v(x, FLOOR, 6), v(x, FLOOR, ALTAR_Z)])

  const altar = { main: [] as V[][], faint: [] as V[][] }
  sanctuary(altar.main, altar.faint)
  return { main, faint, altar }
}

function segments(lines: V[][]) {
  const pos: number[] = []
  for (const l of lines) for (let i = 0; i < l.length - 1; i++) pos.push(l[i].x, l[i].y, l[i].z, l[i + 1].x, l[i + 1].y, l[i + 1].z)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  return g
}

/** Points spaced along the lines, so the drawing glitters. */
function beads(lines: V[][], gap: number) {
  const pos: number[] = []
  const seed: number[] = []
  for (const l of lines)
    for (let i = 0; i < l.length - 1; i++) {
      const len = l[i].distanceTo(l[i + 1])
      const n = Math.max(1, Math.round(len / gap))
      for (let k = 0; k < n; k++) {
        const p = l[i].clone().lerp(l[i + 1], k / n)
        pos.push(p.x, p.y, p.z)
        seed.push(Math.random())
      }
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 1))
  return g
}

function shuffle<T>(a: T[]) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Draws a shape on a 2D canvas and returns `n` points spread over its ink. */
function sample(draw: (ctx: CanvasRenderingContext2D, size: number) => void, n: number, scale: number, cy: number) {
  const size = 320
  const cv = document.createElement('canvas')
  cv.width = cv.height = size
  const ctx = cv.getContext('2d')!
  ctx.fillStyle = '#fff'
  draw(ctx, size)
  const data = ctx.getImageData(0, 0, size, size).data
  const pts: [number, number][] = []
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (data[(y * size + x) * 4 + 3] > 120) pts.push([x, y])
  shuffle(pts)
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const [px, py] = pts.length ? pts[i % pts.length] : [size / 2, size / 2]
    out[i * 3] = (px / size - 0.5) * scale
    out[i * 3 + 1] = -(py / size - 0.5) * scale + cy
    out[i * 3 + 2] = SHAPES_Z + (Math.random() - 0.5) * 0.1
  }
  return out
}

/* Shared depth fade: things far down the nave sink into the dark. */
const fadeChunk = /* glsl */ `
  float depthFade(float z) { return clamp(1.0 - (-z - 4.0) / 30.0, 0.0, 1.0); }
`

const lineVertex = /* glsl */ `
  varying float vFade;
  ${fadeChunk}
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFade = depthFade(mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const lineFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vFade;
  void main() { gl_FragColor = vec4(uColor, uAlpha * vFade * vFade); }
`

const beadVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPR;
  uniform float uSize;
  attribute float aSeed;
  varying float vFade;
  varying float vTw;
  ${fadeChunk}
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFade = depthFade(mv.z);
    vTw = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * (0.8 + aSeed * 1.6) + aSeed * 40.0), 3.0);
    gl_PointSize = uSize * uPR * (6.0 / -mv.z) * (0.6 + vTw * 0.6);
    gl_Position = projectionMatrix * mv;
  }
`
const beadFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uAlpha;
  varying float vFade;
  varying float vTw;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = exp(-d * d * 18.0);
    if (a < 0.02) discard;
    gl_FragColor = vec4(mix(uColor, vec3(1.0, 0.95, 0.82), a * 0.6), a * vTw * vFade * uAlpha);
  }
`

const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPR;
  attribute float aSeed;
  varying float vFade;
  varying float vTw;
  ${fadeChunk}
  void main() {
    vec3 p = position;
    p.y += mod(uTime * (0.03 + aSeed * 0.05) + aSeed * 6.0, 6.0) - 3.0;
    p.x += sin(uTime * 0.2 + aSeed * 30.0) * 0.3;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFade = depthFade(mv.z);
    vTw = 0.4 + 0.6 * (0.5 + 0.5 * sin(uTime * 1.5 + aSeed * 50.0));
    gl_PointSize = (1.2 + aSeed * 2.2) * uPR * (6.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`


const flameVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPR;
  attribute float aSeed;
  varying float vFade;
  varying float vTw;
  ${fadeChunk}
  void main() {
    vec3 p = position;
    float f = sin(uTime * 7.0 + aSeed * 30.0) * 0.5 + sin(uTime * 11.3 + aSeed * 12.0) * 0.5;
    p.y += f * 0.012;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFade = depthFade(mv.z);
    vTw = 0.8 + 0.2 * f;
    gl_PointSize = (26.0 + 5.0 * f) * uPR * (6.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const flameFragment = /* glsl */ `
  uniform float uAlpha;
  varying float vFade;
  varying float vTw;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    c.y *= 0.62; // taller than wide, like a flame
    float d = length(c);
    float core = exp(-d * d * 260.0);
    float halo = exp(-d * d * 22.0) * 0.35;
    float a = core + halo;
    if (a < 0.02) discard;
    vec3 col = mix(vec3(1.0, 0.62, 0.22), vec3(1.0, 0.96, 0.85), core);
    gl_FragColor = vec4(col, a * vTw * vFade * uAlpha);
  }
`

const shapeVertex = /* glsl */ `
  uniform float uTime;
  uniform float uT1;
  uniform float uT2;
  uniform float uT3;
  uniform float uPR;
  uniform float uSize;
  uniform float uFix;
  attribute vec3 aScatter;
  attribute vec3 aCross;
  attribute vec3 aMono;
  attribute float aSeed;
  attribute float aSize;
  varying float vAlpha;
  varying float vTw;

  float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }
  float stag(float u, float s) { return ease(clamp(u * 1.6 - s * 0.6, 0.0, 1.0)); }

  void main() {
    float s = aSeed;
    float p1 = stag(uT1, s);
    float p2 = stag(uT2, s);
    float p3 = stag(uT3, s);
    vec3 sc = aScatter + vec3(sin(uTime * 0.3 + s * 20.0), cos(uTime * 0.25 + s * 15.0), sin(uTime * 0.2 + s * 9.0)) * 0.6;
    vec3 cr = aCross + vec3(sin(uTime * 1.3 + s * 40.0), cos(uTime * 1.1 + s * 30.0), 0.0) * 0.012;
    vec3 mo = aMono + vec3(sin(uTime * 1.2 + s * 50.0), cos(uTime + s * 20.0), 0.0) * 0.01;
    vec3 pos = mix(sc, cr, p1);
    pos = mix(pos, mo, p2);
    // a soft spiral while the shapes change
    float sw = p1 * (1.0 - p1) + p2 * (1.0 - p2);
    pos.x += sw * sin(s * 20.0) * 0.6;
    pos.z += sw * sin(s * 30.0) * 1.2;
    // opening: the light bursts towards the guest
    vec3 dir = normalize(vec3(sin(s * 91.0), cos(s * 57.0), 1.6 + fract(s * 7.0)));
    pos += dir * p3 * 14.0;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    vTw = 0.8 + 0.2 * sin(uTime * 3.0 + s * 50.0);
    float form = max(p1, p2);
    vAlpha = mix(0.45, 1.0, form) * (1.0 - p3);
    gl_PointSize = aSize * uSize * uFix * uPR * vTw * (10.0 / -mv.z);
  }
`
const shapeFragment = /* glsl */ `
  varying float vAlpha;
  varying float vTw;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.5, 0.25, d * 1.6);
    float halo = exp(-d * d * 20.0) * 0.5;
    float a = max(core, halo);
    if (a < 0.02) discard;
    vec3 col = mix(vec3(0.85, 0.66, 0.32), vec3(1.0, 0.95, 0.8), core * 0.7);
    gl_FragColor = vec4(col, a * vAlpha);
  }
`

/*
 * Behind the page (after the opening): soft golden bokeh and twinkling
 * four-point glints floating upwards. They ride with the camera and are
 * spread to fill the screen's shape, so a tall phone gets the same density
 * as a laptop. Nearer ones move more when the guest scrolls.
 */
const glowVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPR;
  uniform float uAspect;
  uniform float uTanHalf;
  uniform float uScroll;
  uniform float uScale;
  attribute vec3 aSeed3;
  attribute float aKind;
  varying float vKind;
  varying float vAlpha;
  varying float vSpin;
  void main() {
    float z = -3.0 - aSeed3.z * 8.0;
    float halfH = -z * uTanHalf;
    float near = 1.0 - aSeed3.z;
    float rise = uTime * (0.018 + 0.03 * near) + uScroll * 0.00035 * (0.4 + near * 1.6);
    float y = (fract(aSeed3.y + rise) * 2.4 - 1.2) * halfH;
    float x = (aSeed3.x * 2.0 - 1.0) * halfH * uAspect * 1.1 + sin(uTime * 0.3 + aSeed3.y * 30.0) * 0.25;
    vec4 mv = vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mv;
    vKind = aKind;
    float tw = 0.5 + 0.5 * sin(uTime * (0.35 + aSeed3.x * 0.6) + aSeed3.y * 60.0);
    // bokeh breathe gently; glints sparkle
    vAlpha = aKind > 0.5 ? pow(tw, 6.0) * mix(0.6, 1.0, near) : mix(0.55, 1.0, tw) * mix(0.55, 1.0, near);
    vSpin = uTime * 0.4 + aSeed3.x * 6.28;
    float px = aKind > 0.5 ? mix(10.0, 22.0, near) : mix(22.0, 86.0, near * near);
    gl_PointSize = px * uScale * uPR;
  }
`
const glowFragment = /* glsl */ `
  uniform float uShow;
  varying float vKind;
  varying float vAlpha;
  varying float vSpin;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float a;
    vec3 col;
    if (vKind > 0.5) {
      // four-point star glint
      float c = cos(vSpin), s = sin(vSpin);
      vec2 q = mat2(c, -s, s, c) * uv;
      float core = exp(-d * d * 70.0);
      float rays = exp(-abs(q.x) * 38.0) * smoothstep(0.5, 0.0, abs(q.y)) + exp(-abs(q.y) * 38.0) * smoothstep(0.5, 0.0, abs(q.x));
      a = core + rays * 0.65;
      col = mix(vec3(0.96, 0.82, 0.52), vec3(1.0, 0.97, 0.88), core);
    } else {
      // soft bokeh disc with a slightly brighter rim
      float disc = smoothstep(0.5, 0.4, d);
      float rim = smoothstep(0.5, 0.44, d) - smoothstep(0.44, 0.34, d);
      a = (disc * 0.16 + rim * 0.14);
      col = vec3(0.94, 0.79, 0.48);
    }
    a *= vAlpha * uShow;
    if (a < 0.004) discard;
    gl_FragColor = vec4(col, a);
  }
`

const LOOK = new THREE.Vector3(0, 1.1, ALTAR_Z)

export class CathedralScene {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera: THREE.PerspectiveCamera
  private shapes?: THREE.ShaderMaterial
  private timed: THREE.ShaderMaterial[] = []
  private tweens: Tween[] = []
  private raf = 0
  private disposed = false
  private active = true
  private clock = new THREE.Clock()
  private mode: Mode = 'intro'
  private building: THREE.Object3D[] = []
  private scrollY = 0
  private glow?: THREE.ShaderMaterial
  /** the building's materials and their full brightness, faded out on opening */
  private fades: { m: THREE.ShaderMaterial; base: number; nave?: boolean }[] = []
  /** how bright the nave is: full while walking up the aisle, faint at the altar */
  private naveDim = 1
  private onScroll = () => (this.scrollY = window.scrollY)
  private modeStart = 0

  /** Start the glide down the nave again from the doorway (after "Tap to begin"). */
  restart() {
    this.naveDim = 1
    this.clock.start()
    this.mode = 'intro'
    this.modeStart = 0
  }
  private flyFrom = 0
  private pointer = { x: 0, y: 0 }
  private eased = { x: 0, y: 0 }
  private onResize = () => this.resize()
  private onPointer = (e: PointerEvent) => {
    this.pointer.x = e.clientX / window.innerWidth - 0.5
    this.pointer.y = e.clientY / window.innerHeight - 0.5
  }

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setClearColor(0x000000, 0)
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.1, 60)
    this.camera.position.set(0, 0.4, 7)
    this.resize()
    window.addEventListener('resize', this.onResize)
    window.addEventListener('pointermove', this.onPointer, { passive: true })
    window.addEventListener('scroll', this.onScroll, { passive: true })
  }

  async build() {
    await document.fonts?.load('200px "Parisienne"').catch(() => undefined)
    if (this.disposed) return
    const mobile = window.innerWidth < 760
    const pr = this.renderer.getPixelRatio()
    const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }

    // the building
    const { main, faint, altar } = building()
    const lineMat = (alpha: number, nave: boolean) => {
      const m = new THREE.ShaderMaterial({ vertexShader: lineVertex, fragmentShader: lineFragment, uniforms: { uColor: { value: GOLD }, uAlpha: { value: alpha } }, ...additive })
      this.fades.push({ m, base: alpha, nave })
      return m
    }
    const beadMat = (nave: boolean) => {
      const m = new THREE.ShaderMaterial({
        vertexShader: beadVertex,
        fragmentShader: beadFragment,
        uniforms: { uTime: { value: 0 }, uPR: { value: pr }, uSize: { value: mobile ? 5 : 6 }, uColor: { value: GOLD }, uAlpha: { value: 0.9 } },
        ...additive,
      })
      this.timed.push(m)
      this.fades.push({ m, base: 0.9, nave })
      return m
    }
    // the nave (fades back once the altar is reached) and the sanctuary (stays bright)
    for (const [lines, nave] of [[{ main, faint }, true], [altar, false]] as const) {
      this.building.push(
        new THREE.LineSegments(segments(lines.main), lineMat(0.5, nave)),
        new THREE.LineSegments(segments(lines.faint), lineMat(0.16, nave)),
        new THREE.Points(beads(lines.main, mobile ? 0.22 : 0.16), beadMat(nave)),
      )
    }
    this.building.forEach((o) => this.scene.add(o))

    // candle flames on and before the altar
    const fs = new Float32Array(FLAMES.length)
    const fp = new Float32Array(FLAMES.length * 3)
    FLAMES.forEach((f, i) => {
      fp.set([f.x, f.y, f.z], i * 3)
      fs[i] = Math.random()
    })
    const fg = new THREE.BufferGeometry()
    fg.setAttribute('position', new THREE.BufferAttribute(fp, 3))
    fg.setAttribute('aSeed', new THREE.BufferAttribute(fs, 1))
    const flameMat = new THREE.ShaderMaterial({
      vertexShader: flameVertex,
      fragmentShader: flameFragment,
      uniforms: { uTime: { value: 0 }, uPR: { value: pr }, uAlpha: { value: 1 } },
      ...additive,
    })
    this.timed.push(flameMat)
    this.fades.push({ m: flameMat, base: 1 })
    const flames = new THREE.Points(fg, flameMat)
    this.building.push(flames)
    this.scene.add(flames)

    // dust in the air
    const nd = mobile ? 500 : 900
    const dp = new Float32Array(nd * 3)
    const ds = new Float32Array(nd)
    for (let i = 0; i < nd; i++) {
      dp[i * 3] = (Math.random() - 0.5) * NAVE_W * 2.4
      dp[i * 3 + 1] = FLOOR + Math.random() * 5.5
      dp[i * 3 + 2] = 7 - Math.random() * 34
      ds[i] = Math.random()
    }
    const dg = new THREE.BufferGeometry()
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3))
    dg.setAttribute('aSeed', new THREE.BufferAttribute(ds, 1))
    const dustMat = new THREE.ShaderMaterial({
      vertexShader: dustVertex,
      fragmentShader: beadFragment,
      uniforms: { uTime: { value: 0 }, uPR: { value: pr }, uColor: { value: GOLD }, uAlpha: { value: 0.7 } },
      ...additive,
    })
    this.timed.push(dustMat)
    this.scene.add(new THREE.Points(dg, dustMat))


    // light that gathers at the altar into the cross, then the monogram
    const n = mobile ? 4200 : 7500
    const endDist = END_Z - SHAPES_Z
    const vh = 2 * Math.abs(endDist) * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    const vw = vh * this.camera.aspect
    const size = Math.min(vw * 0.8, (6.4 * Math.abs(endDist)) / 17.2)
    const cy = LOOK.y + vh * 0.16
    const cross = sample(
      (ctx, s) => {
        const u = s / 320
        ctx.fillRect(144 * u, 22 * u, 32 * u, 276 * u)
        ctx.fillRect(84 * u, 92 * u, 152 * u, 32 * u)
      },
      n,
      size * 0.78,
      cy,
    )
    const mono = sample(
      (ctx, s) => {
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.font = `${s * 0.27}px "Parisienne", cursive`
        ctx.fillText('A&N', s / 2, s / 2)
      },
      n,
      size,
      cy,
    )
    const scatter = new Float32Array(n * 3)
    const seed = new Float32Array(n)
    const sizes = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      scatter[i * 3] = (Math.random() - 0.5) * NAVE_W * 2.2
      scatter[i * 3 + 1] = FLOOR + 0.4 + Math.random() * 5
      scatter[i * 3 + 2] = SHAPES_Z + 2 - Math.random() * 3
      seed[i] = Math.random()
      sizes[i] = 0.6 + Math.random() * 0.8
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(cross, 3))
    g.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3))
    g.setAttribute('aCross', new THREE.BufferAttribute(cross, 3))
    g.setAttribute('aMono', new THREE.BufferAttribute(mono, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    g.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    this.shapes = new THREE.ShaderMaterial({
      vertexShader: shapeVertex,
      fragmentShader: shapeFragment,
      uniforms: {
        uTime: { value: 0 },
        uT1: { value: 0 },
        uT2: { value: 0 },
        uT3: { value: 0 },
        uPR: { value: pr },
        uSize: { value: mobile ? 2.6 : 3 },
        uFix: { value: 1 },
      },
      ...additive,
    })
    this.timed.push(this.shapes)
    const pts = new THREE.Points(g, this.shapes)
    pts.frustumCulled = false
    this.scene.add(pts)
    this.building.push(pts)

    // the page's background: twinkling glints that ride with the camera
    const ng = mobile ? 14 : 24
    const gs = new Float32Array(ng * 3)
    const gk = new Float32Array(ng)
    for (let i = 0; i < ng; i++) {
      gs[i * 3] = Math.random()
      gs[i * 3 + 1] = Math.random()
      gs[i * 3 + 2] = Math.random()
      gk[i] = 1 // twinkling glints only (no bokeh discs)
    }
    const gg = new THREE.BufferGeometry()
    gg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ng * 3), 3))
    gg.setAttribute('aSeed3', new THREE.BufferAttribute(gs, 3))
    gg.setAttribute('aKind', new THREE.BufferAttribute(gk, 1))
    this.glow = new THREE.ShaderMaterial({
      vertexShader: glowVertex,
      fragmentShader: glowFragment,
      uniforms: {
        uTime: { value: 0 },
        uPR: { value: pr },
        uAspect: { value: this.camera.aspect },
        uTanHalf: { value: Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) },
        uScroll: { value: 0 },
        uScale: { value: mobile ? 1 : 1.15 },
        uShow: { value: 0 },
      },
      ...additive,
    })
    this.timed.push(this.glow)
    const glowPts = new THREE.Points(gg, this.glow)
    glowPts.frustumCulled = false
    this.camera.add(glowPts)
    this.scene.add(this.camera)

    this.clock.start()
    this.loop()
  }

  private tween(key: Tween['key'], to: number, dur: number) {
    if (!this.shapes) return
    this.tweens = this.tweens.filter((t) => t.key !== key)
    this.tweens.push({ key, from: this.shapes.uniforms[key].value, to, start: this.clock.getElapsedTime(), dur })
  }

  formCross(dur = 2.8) {
    this.tween('uT1', 1, dur)
  }

  formMonogram(dur = 2.6) {
    this.tween('uT2', 1, dur)
  }

  /** Opening: the light bursts and the camera flies down the nave into it. */
  burst(dur = 2.2) {
    this.tween('uT3', 1, dur)
    this.mode = 'fly'
    this.modeStart = this.clock.getElapsedTime()
    this.flyFrom = this.camera.position.z
  }

  setActive(on: boolean) {
    if (on === this.active) return
    this.active = on
    if (on && !this.disposed) this.loop()
  }

  private resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // keep the nave filling narrow phone screens
    this.camera.fov = w / h < 0.7 ? 62 : 55
    this.camera.updateProjectionMatrix()
  }

  private moveCamera(t: number) {
    const cam = this.camera
    const e = this.mode === 'intro' ? t : t - this.modeStart
    if (this.mode === 'intro') {
      // glide down the aisle over ~9s, then hold
      const k = Math.min(1, e / 9)
      const s = 1 - Math.pow(1 - k, 3)
      cam.position.z = 7 - (7 - END_Z) * s
      cam.position.y = 0.4 + 0.5 * s
      // the walk now ends nearer the altar: keep the sparkles of the cross and A&N
      // the size they had on the old, shorter walk, so they stay gold instead of merging into white
      if (this.shapes) {
        const oldZ = 7 - 15 * s
        this.shapes.uniforms.uFix.value = (cam.position.z - SHAPES_Z) / (oldZ - SHAPES_Z)
      }
      // arriving at the altar, the arches of the aisle melt back so only the altar shines
      const arrive = Math.min(1, Math.max(0, (e - 7) / 3))
      this.naveDim = 1 - 0.88 * arrive * arrive * (3 - 2 * arrive)
      this.fades.forEach((f) => (f.m.uniforms.uAlpha.value = f.base * (f.nave ? this.naveDim : 1)))
    } else if (this.mode === 'fly') {
      // fly forward while the cathedral dissolves into the dark
      const k = Math.min(1, e / 2.2)
      const fade = Math.pow(1 - Math.min(1, e / 1.6), 1.5)
      this.fades.forEach((f) => (f.m.uniforms.uAlpha.value = f.base * fade * (f.nave ? this.naveDim : 1)))
      cam.position.z = this.flyFrom - 14 * k * k * k
      if (k >= 1) {
        // hidden by the flash of light: the building goes, the dust stays
        this.mode = 'dust'
        this.modeStart = t
        this.building.forEach((o) => (o.visible = false))
      }
    } else {
      // behind the page: drift gently, and let scrolling stir the dust
      cam.position.z = 5 - Math.sin(t * 0.05) * 1.5
      cam.position.y = 0.8 - this.scrollY * 0.0005
    }
    this.eased.x += (this.pointer.x - this.eased.x) * 0.04
    this.eased.y += (this.pointer.y - this.eased.y) * 0.04
    cam.position.x = this.eased.x * 0.8 + Math.sin(t * 0.15) * 0.15
    const ly = this.mode === 'dust' ? cam.position.y + 0.3 : LOOK.y
    cam.lookAt(LOOK.x + this.eased.x * 0.6, ly - this.eased.y * 0.6, LOOK.z)
  }

  private loop = () => {
    if (this.disposed || !this.active) return
    this.raf = requestAnimationFrame(this.loop)
    const t = this.clock.getElapsedTime()
    for (const m of this.timed) m.uniforms.uTime.value = t
    if (this.shapes) {
      this.tweens = this.tweens.filter((tw) => {
        const k = Math.min(1, (t - tw.start) / tw.dur)
        this.shapes!.uniforms[tw.key].value = tw.from + (tw.to - tw.from) * k
        return k < 1
      })
    }
    this.moveCamera(t)
    if (this.glow) {
      const u = this.glow.uniforms
      u.uShow.value = this.mode === 'dust' ? Math.min(1, (t - this.modeStart) / 2.5) : 0
      u.uScroll.value = this.scrollY
      u.uAspect.value = this.camera.aspect
      u.uTanHalf.value = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    }
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.onResize)
    window.removeEventListener('pointermove', this.onPointer)
    window.removeEventListener('scroll', this.onScroll)
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose()
      ;(m.material as THREE.Material | undefined)?.dispose?.()
    })
    this.renderer.dispose()
  }
}
