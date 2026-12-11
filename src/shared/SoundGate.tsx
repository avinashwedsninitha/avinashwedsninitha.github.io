import { useEffect, useState, type RefObject } from 'react'
import { useI18n } from './i18n'
import type { WeddingMusic } from './music'

/**
 * "Tap to begin": browsers only allow sound after a tap, so this one tap lets
 * the organ play through the whole intro. If the browser already allows sound,
 * it steps aside by itself.
 */
export function SoundGate({ music, onBegin }: { music: RefObject<WeddingMusic | null>; onBegin: () => void }) {
  const { w, t } = useI18n()
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  const begin = () => {
    if (leaving) return
    setLeaving(true)
    music.current?.start()
    onBegin()
    window.setTimeout(() => setGone(true), 900)
  }

  // music already allowed (or no sound at all): skip straight to the intro
  useEffect(() => {
    const id = window.setTimeout(() => music.current?.playing && begin(), 400)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (gone) return null
  return (
    <div
      className={`sound-gate ${leaving ? 'is-leaving' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={t.beginHint}
      onClick={begin}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && begin()}
    >
      {/* the couple's portrait, barely there, behind the monogram */}
      <img className="gate-photo" src="images/gate-bg.webp" alt="" aria-hidden decoding="async" />
      <svg className="gate-cross" viewBox="0 0 24 40" aria-hidden>
        <path d="M10.5 0h3v11h9v3h-9v26h-3V14h-9v-3h9z" fill="currentColor" />
      </svg>
      <p className="gate-names">
        {w.groom.initial}
        <em>&amp;</em>
        {w.bride.initial}
      </p>
      <p className="gate-hint">{t.beginHint}</p>
      <p className="gate-sub">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
          <path d="M9 17.5V5l11-2v12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" />
          <circle cx="17.5" cy="15.5" r="2.5" fill="currentColor" />
        </svg>
        {t.withMusic}
      </p>
    </div>
  )
}
