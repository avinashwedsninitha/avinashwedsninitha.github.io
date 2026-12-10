/*
 * Ornaments for the night design: a gothic arch drawn in fine gold line,
 * a candle, light rays and a gold rule. The arch is a frame drawn around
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

/** A church candle with a flickering flame. */
export function Candle({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <span className={`candle ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden>
      <span className="flame-glow" />
      <span className="flame" style={{ animationDelay: `${delay}s` }} />
      <span className="wick" />
      <span className="wax" />
    </span>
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
