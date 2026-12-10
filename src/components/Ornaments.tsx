import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

export function Cross(props: P) {
  return (
    <svg viewBox="0 0 40 60" fill="none" aria-hidden {...props}>
      <defs>
        <linearGradient id="crossGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D39B" />
          <stop offset=".5" stopColor="#B8914F" />
          <stop offset="1" stopColor="#E2C687" />
        </linearGradient>
      </defs>
      <path
        d="M17 2h6v16h15v6H23v34h-6V24H2v-6h15z"
        fill="url(#crossGold)"
        stroke="#9C7A3C"
        strokeWidth=".6"
      />
    </svg>
  )
}

export function Dove(props: P) {
  return (
    <svg viewBox="0 0 120 80" fill="none" aria-hidden {...props}>
      <path
        d="M8 46c14-2 26 2 36 10 4-12 2-28-10-40 18 6 30 18 34 34 6-10 18-16 34-16-8 6-12 12-14 20 8 0 14 2 18 6-10 0-18 2-24 8-10 10-30 12-46 6-10-4-20-14-28-28z"
        fill="currentColor"
        opacity=".92"
      />
      <path d="M96 48c2 1 3 1 4 0" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M100 40c6-2 10 0 14 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
      <path d="M106 36c-1 3 0 6 3 8" stroke="#7C8B6E" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="110" cy="35" rx="3" ry="1.6" fill="#7C8B6E" transform="rotate(-30 110 35)" />
    </svg>
  )
}

export function Divider({ className = '' }: { className?: string }) {
  return (
    <div className={`divider ${className}`} aria-hidden>
      <span className="divider-line" />
      <svg viewBox="0 0 64 24" width="64" height="24">
        <path d="M32 2v20M24 9h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path
          d="M2 12c8-6 14-6 18 0-4 6-10 6-18 0zM62 12c-8-6-14-6-18 0 4 6 10 6 18 0z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <span className="divider-line" />
    </div>
  )
}

/** Eucalyptus-and-rose spray used in corners. */
export function FloralSpray(props: P) {
  const leaf = (x: number, y: number, r: number, s = 1) => (
    <ellipse
      key={`${x}-${y}`}
      cx={x}
      cy={y}
      rx={9 * s}
      ry={5 * s}
      transform={`rotate(${r} ${x} ${y})`}
      fill="#9AAA8C"
      opacity=".85"
    />
  )
  return (
    <svg viewBox="0 0 220 220" fill="none" aria-hidden {...props}>
      <path d="M6 214C40 150 90 96 210 20" stroke="#7C8B6E" strokeWidth="2" strokeLinecap="round" />
      <path d="M60 140C70 110 66 86 50 60" stroke="#7C8B6E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M120 80c26 4 46 16 62 36" stroke="#7C8B6E" strokeWidth="1.4" strokeLinecap="round" />
      {[
        [30, 175, -40],
        [48, 150, 20],
        [70, 128, -50],
        [92, 108, 10],
        [116, 88, -40],
        [140, 70, 15],
        [164, 52, -35],
        [188, 36, 10],
        [56, 100, -70, 0.8],
        [52, 78, -100, 0.7],
        [146, 86, 30, 0.8],
        [168, 102, 50, 0.7],
      ].map(([x, y, r, s]) => leaf(x, y, r, s))}
      <g transform="translate(40 52)">
        <circle r="16" fill="#F1D9D0" />
        <path d="M-9-2c4-8 14-8 18 0-4 8-14 8-18 0z" fill="#E7BFB2" />
        <circle r="5" fill="#D9A797" />
      </g>
      <g transform="translate(184 118)">
        <circle r="13" fill="#F6E7DF" />
        <path d="M-7-1c3-6 11-6 14 0-3 6-11 6-14 0z" fill="#EBCFC4" />
        <circle r="4" fill="#DDB3A5" />
      </g>
      <g transform="translate(110 104)">
        <circle r="9" fill="#FBF3EA" stroke="#E2C9A6" />
        <circle r="3" fill="#E2C9A6" />
      </g>
      {[
        [78, 70],
        [140, 132],
        [24, 140],
        [200, 70],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#C9A96E" opacity=".8" />
      ))}
    </svg>
  )
}

export function Monogram({ a, b }: { a: string; b: string }) {
  return (
    <div className="monogram" aria-label={`${a} and ${b}`}>
      <span>{a[0]}</span>
      <em>&amp;</em>
      <span>{b[0]}</span>
    </div>
  )
}

export function EventIcon({ kind }: { kind: 'church' | 'rings' | 'glass' }) {
  const common = { stroke: 'currentColor', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (kind === 'church')
    return (
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden>
        <path {...common} d="M24 3v8M20 7h8M24 11l-10 10v23h20V21z" />
        <path {...common} d="M14 27H6v17h8M34 27h8v17h-8" />
        <path {...common} d="M20 44v-8a4 4 0 0 1 8 0v8" />
        <circle {...common} cx="24" cy="24" r="3" />
      </svg>
    )
  if (kind === 'rings')
    return (
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden>
        <circle {...common} cx="18" cy="28" r="11" />
        <circle {...common} cx="30" cy="28" r="11" />
        <path {...common} d="M15 12l3-5 3 5-3 3z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden>
      <path {...common} d="M10 6h10l-1 12a4 4 0 0 1-8 0zM15 22v16M10 40h10" />
      <path {...common} d="M28 6h10l-1 12a4 4 0 0 1-8 0zM33 22v16M28 40h10" />
      <path {...common} d="M22 10l4 2M22 14l4-2" />
    </svg>
  )
}

/** Stained-glass rose window in gold tracery with soft jewel-tone panes. */
export function RoseWindow({ className = '', glow = true }: { className?: string; glow?: boolean }) {
  const panes = ['#E9C4D0', '#CFC4EC', '#CFE0C4', '#F1DDB0', '#E9C4D0', '#C9D6EE']
  const petals = Array.from({ length: 12 }, (_, i) => i * 30)
  const beads = Array.from({ length: 24 }, (_, i) => i * 15)
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden>
      <defs>
        <linearGradient id="rwGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F1DFAB" />
          <stop offset=".5" stopColor="#B8914F" />
          <stop offset="1" stopColor="#E9D39B" />
        </linearGradient>
        <radialGradient id="rwGlow">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow && <circle r="98" fill="url(#rwGlow)" />}
      <g stroke="url(#rwGold)" strokeWidth="1.1" fill="none">
        <circle r="96" />
        <circle r="90" />
        {beads.map((a) => (
          <circle key={a} cx="0" cy="-93" r="2.2" transform={`rotate(${a})`} fill="url(#rwGold)" stroke="none" />
        ))}
        {petals.map((a, i) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0-30C14-44 14-70 0-86C-14-70-14-44 0-30z" fill={panes[i % panes.length]} fillOpacity=".55" />
            <path d="M0-40C7-50 7-64 0-74C-7-64-7-50 0-40z" />
            <circle cx="0" cy="-58" r="3.2" fill="url(#rwGold)" stroke="none" opacity=".8" />
          </g>
        ))}
        {petals.map((a, i) => (
          <circle key={`s${a}`} cx="0" cy="-80" r="7" transform={`rotate(${a + 15})`} fill={panes[(i + 3) % panes.length]} fillOpacity=".5" />
        ))}
        <circle r="30" />
        {[0, 90, 180, 270].map((a) => (
          <circle key={`q${a}`} cx="0" cy="-12" r="12" transform={`rotate(${a})`} fill="#F6E9F0" fillOpacity=".55" />
        ))}
        <circle r="6" fill="url(#rwGold)" />
      </g>
    </svg>
  )
}
