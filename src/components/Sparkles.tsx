import { useMemo } from 'react'

/** Tiny twinkling gold stars. */
export function Sparkles({ count = 26 }: { count?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 4 + Math.random() * 8,
        delay: -Math.random() * 4,
        duration: 2.4 + Math.random() * 3,
      })),
    [count],
  )
  return (
    <div className="sparkles" aria-hidden>
      {stars.map((s) => (
        <span
          key={s.id}
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
