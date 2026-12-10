import { useEffect, useState } from 'react'
import { wedding } from '../config'
import { Cross, Dove } from './Ornaments'

/**
 * Opening screen: the couple's names write themselves in gold ink,
 * a dove crosses the page, then a tap dissolves it into the invitation.
 * Tapping at any moment skips straight in.
 */
export function Calligraphy({ onOpen }: { onOpen: () => void }) {
  const [started, setStarted] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  // Wait for the script font so the ink traces the real letter shapes.
  useEffect(() => {
    let done = false
    const go = () => {
      if (!done) {
        done = true
        setStarted(true)
      }
    }
    document.fonts?.load('64px "Great Vibes"').then(go, go)
    const t = window.setTimeout(go, 1500)
    return () => window.clearTimeout(t)
  }, [])

  if (gone) return null

  const enter = () => {
    if (leaving) return
    setLeaving(true)
    onOpen()
    window.setTimeout(() => setGone(true), 1300)
  }

  return (
    <div
      className={`ink-screen ${started ? 'is-writing' : ''} ${leaving ? 'is-leaving' : ''}`}
      role="button"
      tabIndex={0}
      aria-label="Tap to open the invitation"
      onClick={enter}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && enter()}
    >
      <div className="ink-glow" />
      <Cross className="ink-cross" />

      <svg className="ink-names" viewBox="0 0 400 330" aria-hidden>
        <defs>
          <linearGradient id="inkGold" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#A77F3E" />
            <stop offset=".35" stopColor="#E9D39B" />
            <stop offset=".6" stopColor="#B8914F" />
            <stop offset="1" stopColor="#F1DFAB" />
          </linearGradient>
        </defs>
        <text className="ink-line ink-1" x="200" y="120" textAnchor="middle">
          {wedding.groom.name}
        </text>
        <text className="ink-line ink-amp" x="200" y="185" textAnchor="middle">
          &amp;
        </text>
        <text className="ink-line ink-2" x="200" y="275" textAnchor="middle">
          {wedding.bride.name}
        </text>
      </svg>

      <Dove className="ink-dove" />

      <p className="ink-date">{wedding.dateLabel}</p>
      <p className="ink-hint">
        <span className="tap-dot" /> Tap to open your invitation
      </p>
    </div>
  )
}
