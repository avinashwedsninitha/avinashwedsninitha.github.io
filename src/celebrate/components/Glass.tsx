import { useId } from 'react'

/* Jewel "glass" (sapphire, amethyst, gold, ivory, rose) with gold "leading". */
export const GLASS = ['#3E4BA8', '#7A5BC0', '#D9B566', '#F4EBD8', '#B86A7A', '#5A79C9']
const LEAD = '#C9A253'

/** A circular rose window in jewel-toned glass. */
export function RoseWindow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden>
      <circle r="98" fill="#fff" fillOpacity=".35" stroke={LEAD} strokeWidth="1.4" />
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={`o${i}`}
          d="M0 -95C14 -82 14 -64 0 -54C-14 -64 -14 -82 0 -95z"
          fill={GLASS[i % GLASS.length]}
          stroke={LEAD}
          strokeWidth="1.1"
          transform={`rotate(${i * 22.5})`}
        />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={`d${i}`} cx="0" cy="-60" r="4" fill={GLASS[(i + 3) % GLASS.length]} stroke={LEAD} strokeWidth=".9" transform={`rotate(${i * 22.5 + 11.25})`} />
      ))}
      <circle r="50" fill="#fff" fillOpacity=".4" stroke={LEAD} strokeWidth="1.2" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={`i${i}`}
          d="M0 -47C9 -38 9 -26 0 -18C-9 -26 -9 -38 0 -47z"
          fill={GLASS[(i + 1) % GLASS.length]}
          stroke={LEAD}
          strokeWidth="1"
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r="15" fill="#FFF8E8" stroke={LEAD} strokeWidth="1.2" />
      <path d="M-2 -10h4v7h7v4h-7v9h-4v-9h-7v-4h7z" fill={LEAD} />
    </svg>
  )
}

/**
 * A gothic pointed-arch window: a band of jewel glass panes with gold leading,
 * framing a picture.
 */
export function ArchWindow({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const id = useId().replace(/:/g, '')
  const outer = 'M0 400V172C0 86 62 26 150 0C238 26 300 86 300 172V400Z'
  const inner = 'M20 400V176C20 100 74 48 150 24C226 48 280 100 280 176V400Z'
  const panes = 26
  return (
    <svg viewBox="0 0 300 400" className={className} role="img" aria-label={alt}>
      <defs>
        <clipPath id={`band${id}`}>
          <path d={`${outer}${inner}`} clipRule="evenodd" fillRule="evenodd" />
        </clipPath>
        <clipPath id={`in${id}`}>
          <path d={inner} />
        </clipPath>
        <linearGradient id={`fade${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".72" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".9" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#band${id})`}>
        {Array.from({ length: panes }, (_, i) => {
          const a0 = (-200 + (i * 220) / panes) * (Math.PI / 180)
          const a1 = (-200 + ((i + 1) * 220) / panes) * (Math.PI / 180)
          const cx = 150
          const cy = 210
          const R = 400
          return (
            <path
              key={i}
              d={`M${cx} ${cy}L${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R}L${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}Z`}
              fill={GLASS[i % GLASS.length]}
              stroke={LEAD}
              strokeWidth="1.2"
            />
          )
        })}
      </g>

      <path d={inner} fill="#FFFBF4" />
      <image href={src} x="20" y="24" width="260" height="376" preserveAspectRatio="xMidYMid slice" clipPath={`url(#in${id})`} />
      <path d={inner} fill={`url(#fade${id})`} />
      <path d={outer} fill="none" stroke={LEAD} strokeWidth="2.4" />
      <path d={inner} fill="none" stroke={LEAD} strokeWidth="1.6" />
      <circle cx="150" cy="12" r="4" fill={LEAD} />
    </svg>
  )
}

/** Soft heavenly rays falling from above. */
export function Rays({ className = '' }: { className?: string }) {
  return <div className={`rays ${className}`} aria-hidden />
}

/** Thin gold rule with a small cross in the middle. */
export function GoldRule() {
  return (
    <span className="gold-rule" aria-hidden>
      <i />
      <svg viewBox="0 0 12 18" width="10" height="15">
        <path d="M5 0h2v5h5v2H7v11H5V7H0V5h5z" fill={LEAD} />
      </svg>
      <i />
    </span>
  )
}
