/*
 * Ornaments for the night design: a gothic arch drawn in fine gold line,
 * light rays and a gold rule. The arch is a frame drawn around
 * content; it never crops a photo.
 */

/** A pointed-arch outline that stretches to fill its parent. */
export function GothicFrame({ className = '' }: { className?: string }) {
  return (
    <svg className={`gothic-frame ${className}`} viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden>
      <path d="M1 149V50C1 24 22 9 50 1C78 9 99 24 99 50V149Z" vectorEffect="non-scaling-stroke" />
      <path className="inner" d="M4 146V51C4 27 24 13 50 5C76 13 96 27 96 51V146Z" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function Rays({ className = '' }: { className?: string }) {
  return <div className={`rays ${className}`} aria-hidden />
}

export function GoldRule() {
  return (
    <span className="gold-rule" aria-hidden>
      <i />
      <svg viewBox="0 0 10 14" width="9" height="13">
        <path d="M4 0h2v4h4v2H6v8H4V6H0V4h4z" fill="currentColor" />
      </svg>
      <i />
    </span>
  )
}

/** Two interlocked gold wedding rings; the right one carries a diamond. */
export function WeddingRings({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="16 12 88 76" aria-hidden>
      <defs>
        <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c9" />
          <stop offset=".35" stopColor="#e2c27a" />
          <stop offset=".7" stopColor="#b8892e" />
          <stop offset="1" stopColor="#f0d590" />
        </linearGradient>
        <linearGradient id="ringGem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9e4f5" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#ringGold)" strokeWidth="4.5" strokeLinecap="round">
        <path d="M64.03 42.16A24 24 0 1 1 55.26 35.86" />
        <path d="M55.97 73.84A24 24 0 1 1 64.74 80.14" />
      </g>
      <g stroke="#fff6dc" strokeOpacity=".55" strokeWidth=".7" fill="none">
        <path d="M63.2 43.4A22.4 22.4 0 1 1 55 37.5" />
        <path d="M56.8 72.6A22.4 22.4 0 1 1 65 78.5" />
      </g>
      <path d="M71 33.5l-1.5 2.5M77 33.5l1.5 2.5" stroke="#d4ae5e" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M66 25l4-6h8l4 6-8 9z" fill="url(#ringGem)" stroke="#d4ae5e" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M66 25h16M70 19l2 6 2 9M78 19l-2 6-2 9M72 25l2-6 2 6" stroke="#c9a253" strokeWidth=".6" fill="none" />
      <circle cx="80" cy="20" r="1.1" fill="#fff" />
    </svg>
  )
}
