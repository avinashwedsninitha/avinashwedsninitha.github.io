import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

function diff(target: number) {
  const ms = Math.max(0, target - Date.now())
  return {
    done: ms === 0,
    parts: [Math.floor(ms / 86_400_000), Math.floor(ms / 3_600_000) % 24, Math.floor(ms / 60_000) % 60, Math.floor(ms / 1000) % 60],
  }
}

export function Countdown() {
  const { w: wedding, t } = useI18n()
  const target = new Date(wedding.date).getTime()
  const [left, setLeft] = useState(() => diff(target))

  useEffect(() => {
    const id = window.setInterval(() => setLeft(diff(target)), 1000)
    return () => window.clearInterval(id)
  }, [target])

  return (
    <section className="section countdown" id="countdown">
      <Bouquet corner="tl" size={200} className="b-soft" />
      <Bouquet corner="br" size={180} className="b-soft" />
      <Reveal className="countdown-art">
        <span className="countdown-halo" aria-hidden />
        <img src={wedding.countdownCutout} alt={`${wedding.groom.name} and ${wedding.bride.name}`} loading="lazy" decoding="async" />
      </Reveal>
      <Reveal>
        <p className="eyebrow">{t.cdEyebrow}</p>
        <h2 className="section-title">{t.cdTitle}</h2>
      </Reveal>
      {left.done ? (
        <Reveal className="countdown-done">
          <p>{t.cdDone}</p>
        </Reveal>
      ) : (
        <div className="countdown-grid">
          {left.parts.map((v, i) => (
            <Reveal key={i} className="countdown-cell" delay={i * 90}>
              <span className="countdown-value">{String(v).padStart(2, '0')}</span>
              <span className="countdown-label">{t.units[i]}</span>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
