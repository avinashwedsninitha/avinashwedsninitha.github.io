import type { CSSProperties } from 'react'

/* Hand-built floral pieces (static SVG, cheap to render on phones).
   Palette follows the invitation: blush roses, ivory peonies,
   lavender sprigs for the saree, eucalyptus greens, gold berries. */

const C = {
  rose: '#E7AFA2',
  roseDeep: '#C9837A',
  roseLight: '#F6D8CF',
  ivory: '#FBF3E6',
  ivoryEdge: '#E8D5B5',
  lavender: '#B9A6DE',
  lavenderDeep: '#9580C6',
  leaf: '#9AAA8C',
  leafDeep: '#6F8064',
  stem: '#7C8B6E',
  gold: '#C9A96E',
}

function Rose({ x, y, r = 16, tone = 'blush' }: { x: number; y: number; r?: number; tone?: 'blush' | 'ivory' }) {
  const base = tone === 'blush' ? C.rose : C.ivory
  const deep = tone === 'blush' ? C.roseDeep : C.ivoryEdge
  const light = tone === 'blush' ? C.roseLight : '#FFFDF8'
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={base} />
      <circle r={r * 0.78} fill={light} opacity=".55" />
      <path
        d={`M${-r * 0.75} ${r * 0.1}C${-r * 0.6} ${-r * 0.7} ${r * 0.55} ${-r * 0.8} ${r * 0.72} ${-r * 0.05}`}
        fill="none"
        stroke={deep}
        strokeWidth={r * 0.09}
        strokeLinecap="round"
        opacity=".7"
      />
      <path
        d={`M${-r * 0.5} ${r * 0.45}C${-r * 0.1} ${r * 0.8} ${r * 0.55} ${r * 0.5} ${r * 0.6} ${r * 0.1}`}
        fill="none"
        stroke={deep}
        strokeWidth={r * 0.08}
        strokeLinecap="round"
        opacity=".55"
      />
      <path
        d={`M${-r * 0.35} ${-r * 0.05}C${-r * 0.3} ${-r * 0.45} ${r * 0.3} ${-r * 0.45} ${r * 0.32} ${r * 0.02}C${r * 0.3} ${r * 0.35} ${-r * 0.2} ${r * 0.38} ${-r * 0.18} ${r * 0.05}`}
        fill="none"
        stroke={deep}
        strokeWidth={r * 0.08}
        strokeLinecap="round"
      />
      <circle r={r * 0.12} fill={deep} />
    </g>
  )
}

function Peony({ x, y, r = 20 }: { x: number; y: number; r?: number }) {
  const petals = Array.from({ length: 7 }, (_, i) => (i * 360) / 7)
  return (
    <g transform={`translate(${x} ${y})`}>
      {petals.map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.55} rx={r * 0.48} ry={r * 0.6} transform={`rotate(${a})`} fill={C.ivory} stroke={C.ivoryEdge} strokeWidth=".8" />
      ))}
      {petals.map((a) => (
        <ellipse key={`i${a}`} cx="0" cy={-r * 0.3} rx={r * 0.28} ry={r * 0.36} transform={`rotate(${a + 25})`} fill="#FFF8EE" stroke={C.ivoryEdge} strokeWidth=".6" />
      ))}
      <circle r={r * 0.2} fill={C.gold} opacity=".75" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={`d${a}`} cx="0" cy={-r * 0.28} r={r * 0.05} transform={`rotate(${a})`} fill={C.gold} />
      ))}
    </g>
  )
}

function Leaf({ x, y, a, s = 1, deep = false }: { x: number; y: number; a: number; s?: number; deep?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0C8-9 22-9 30 0C22 9 8 9 0 0z" fill={deep ? C.leafDeep : C.leaf} opacity=".92" />
      <path d="M2 0H27" stroke="#ffffff" strokeOpacity=".35" strokeWidth=".8" />
    </g>
  )
}

function Lavender({ x, y, a, len = 70 }: { x: number; y: number; a: number; len?: number }) {
  const buds = Array.from({ length: 9 }, (_, i) => i)
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d={`M0 0V${-len}`} stroke={C.stem} strokeWidth="1.2" />
      {buds.map((i) => (
        <g key={i} transform={`translate(0 ${-len * 0.35 - i * (len * 0.075)})`}>
          <ellipse cx="-2.6" cy="0" rx="2.6" ry="3.6" fill={i % 2 ? C.lavender : C.lavenderDeep} transform="rotate(-25)" />
          <ellipse cx="2.6" cy="-1.5" rx="2.6" ry="3.6" fill={i % 2 ? C.lavenderDeep : C.lavender} transform="rotate(25)" />
        </g>
      ))}
    </g>
  )
}

function Breath({ x, y, a, len = 50 }: { x: number; y: number; a: number; len?: number }) {
  const pts: [number, number][] = [
    [-8, -len * 0.7],
    [6, -len * 0.82],
    [-2, -len],
    [12, -len * 0.55],
    [-14, -len * 0.48],
    [3, -len * 0.62],
  ]
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      {pts.map(([px, py], i) => (
        <g key={i}>
          <path d={`M0 0Q${px * 0.3} ${py * 0.6} ${px} ${py}`} stroke={C.stem} strokeWidth=".7" fill="none" />
          <circle cx={px} cy={py} r="2.6" fill="#fff" stroke={C.ivoryEdge} strokeWidth=".5" />
        </g>
      ))}
    </g>
  )
}

/**
 * A corner bouquet, drawn for the top-left corner. Use `corner` to mirror it
 * into any other corner of its positioned parent.
 */
export function Bouquet({
  corner = 'tl',
  size = 220,
  className = '',
  style,
}: {
  corner?: 'tl' | 'tr' | 'bl' | 'br'
  size?: number
  className?: string
  style?: CSSProperties
}) {
  const flip = { tl: '', tr: 'scale(-1 1)', bl: 'scale(1 -1)', br: 'scale(-1 -1)' }[corner]
  const pos: CSSProperties = {
    position: 'absolute',
    width: size,
    height: size,
    pointerEvents: 'none',
    [corner.includes('t') ? 'top' : 'bottom']: 0,
    [corner.includes('l') ? 'left' : 'right']: 0,
    ...style,
  }
  return (
    <svg viewBox="0 0 260 260" className={`bouquet ${className}`} style={pos} aria-hidden>
      <g transform={flip ? `translate(130 130) ${flip} translate(-130 -130)` : undefined}>
        {/* greenery fanning out from the corner */}
        <path d="M-4 -4C40 40 90 70 170 92" stroke={C.stem} strokeWidth="1.6" fill="none" />
        <path d="M-4 -4C30 50 60 110 82 180" stroke={C.stem} strokeWidth="1.6" fill="none" />
        <path d="M-4 -4C60 20 140 20 220 30" stroke={C.stem} strokeWidth="1.2" fill="none" />
        <path d="M-4 -4C10 60 14 140 20 220" stroke={C.stem} strokeWidth="1.2" fill="none" />
        {[
          [60, 47, 10],
          [96, 68, -20, 1.1],
          [130, 80, 20],
          [160, 88, -10, 0.9],
          [150, 26, -10, 0.9, true],
          [190, 28, 10, 0.8],
          [46, 110, 70],
          [66, 150, 100, 1.1, true],
          [78, 176, 70, 0.9],
          [18, 150, 95, 0.9],
          [20, 196, 80, 0.8, true],
          [110, 22, -30, 0.9, true],
        ].map(([x, y, a, s, d], i) => (
          <Leaf key={i} x={x as number} y={y as number} a={a as number} s={(s as number) ?? 1} deep={!!d} />
        ))}
        <Lavender x={70} y={70} a={58} len={95} />
        <Lavender x={70} y={70} a={32} len={80} />
        <Lavender x={60} y={60} a={78} len={70} />
        <Breath x={64} y={64} a={110} len={70} />
        <Breath x={64} y={64} a={160} len={64} />
        {/* blooms */}
        <Peony x={62} y={62} r={30} />
        <Rose x={108} y={44} r={20} />
        <Rose x={40} y={110} r={18} />
        <Rose x={104} y={98} r={13} tone="ivory" />
        <Rose x={22} y={36} r={14} />
        {[
          [140, 60],
          [126, 118],
          [84, 132],
          [150, 104],
          [36, 150],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill={C.gold} opacity=".85" />
        ))}
      </g>
    </svg>
  )
}

function garlandTile() {
  const pts: string[] = []
  for (let k = 1; k < 12; k++) {
    const t = k / 12
    const x = 2 * (1 - t) * t * 50 + t * t * 100
    const y = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 62 + t * t * 6
    pts.push(
      k % 3 === 0
        ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="${C.rose}" stroke="${C.roseDeep}" stroke-width=".6"/>`
        : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#fff" stroke="${C.ivoryEdge}" stroke-width=".5"/>`,
    )
  }
  const tassel = Array.from(
    { length: 6 },
    (_, k) => `<circle cx="2" cy="${8 + k * 6}" r="2.4" fill="#fff" stroke="${C.ivoryEdge}" stroke-width=".5"/>`,
  ).join('')
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60" width="100" height="60">` +
    `<path d="M0 6Q50 62 100 6" stroke="${C.leafDeep}" stroke-width="1" fill="none"/>` +
    pts.join('') +
    tassel +
    `<circle cx="2" cy="47" r="4" fill="${C.rose}" stroke="${C.roseDeep}" stroke-width=".6"/>` +
    `<circle cx="2" cy="5" r="3" fill="${C.gold}"/>` +
    `</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const GARLAND = garlandTile()

/** A hanging swag of jasmine strands and roses that repeats across the top of a section. */
export function Garland({ className = '' }: { className?: string }) {
  return <div className={`garland ${className}`} style={{ backgroundImage: GARLAND }} aria-hidden />
}
