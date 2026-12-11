import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { Cross, Dove } from './Ornaments'
import { Bouquet, Garland } from './Florals'

/**
 * Opening screen: the couple's names write themselves in gold ink above a
 * sealed envelope. Tapping opens the flap, the letter slides out, and the
 * screen dissolves into the invitation (starting the music).
 */
export function Envelope({ onOpen }: { onOpen: () => void }) {
  const { w: wedding, t } = useI18n()
  const [started, setStarted] = useState(false)
  const [opening, setOpening] = useState(false)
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
    document.fonts?.load('64px "Parisienne"').then(go, go)
    const t = window.setTimeout(go, 1500)
    return () => window.clearTimeout(t)
  }, [])

  if (gone) return null

  const open = () => {
    if (opening) return
    setOpening(true)
    onOpen()
    window.setTimeout(() => setGone(true), 2300)
  }

  const g = wedding.groom.name
  const b = wedding.bride.name

  return (
    <div
      className={`ink-screen ${started ? 'is-writing' : ''} ${opening ? 'is-opening' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={t.sealHint}
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open()}
    >
      <div className="ink-glow" />
      <Garland className="garland-top" />
      <Bouquet corner="tl" size={230} className="b-soft" style={{ top: 30 }} />
      <Bouquet corner="br" size={260} />

      <svg className="ink-names" viewBox="0 0 400 270" aria-label={`${g} and ${b}`}>
        <defs>
          <linearGradient id="inkGold" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#8a6128" />
            <stop offset=".35" stopColor="#c9a35c" />
            <stop offset=".6" stopColor="#9c7434" />
            <stop offset="1" stopColor="#d4b06a" />
          </linearGradient>
        </defs>
        <text className="ink-line ink-1" x="200" y="95" textAnchor="middle">
          {g}
        </text>
        <text className="ink-line ink-amp" x="200" y="155" textAnchor="middle">
          &amp;
        </text>
        <text className="ink-line ink-2" x="200" y="235" textAnchor="middle">
          {b}
        </text>
      </svg>

      <Dove className="ink-dove" />

      <div className="envelope" aria-hidden>
        <span className="envelope-back" />
        <span className="envelope-letter">
          <Cross className="envelope-cross" />
          <span className="envelope-mono gold-script">
            {wedding.groom.initial}
            <em>&amp;</em>
            {wedding.bride.initial}
          </span>
        </span>
        <span className="envelope-front" />
        <span className="envelope-flap" />
        <span className="seal">
          <span>
            {wedding.groom.initial}
            <em>&amp;</em>
            {wedding.bride.initial}
          </span>
        </span>
      </div>

      <p className="ink-hint">
        <span className="tap-dot" /> {t.sealHint}
      </p>
    </div>
  )
}
