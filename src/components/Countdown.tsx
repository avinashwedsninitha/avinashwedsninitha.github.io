import { useEffect, useState } from 'react'
import { wedding } from '../config'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

function diff(target: number) {
  const ms = Math.max(0, target - Date.now())
  return {
    done: ms === 0,
    parts: [
      { label: 'Days', value: Math.floor(ms / 86_400_000) },
      { label: 'Hours', value: Math.floor(ms / 3_600_000) % 24 },
      { label: 'Minutes', value: Math.floor(ms / 60_000) % 60 },
      { label: 'Seconds', value: Math.floor(ms / 1000) % 60 },
    ],
  }
}

export function Countdown() {
  const target = new Date(wedding.date).getTime()
  const [t, setT] = useState(() => diff(target))

  useEffect(() => {
    const id = window.setInterval(() => setT(diff(target)), 1000)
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
        <p className="eyebrow">Counting the days</p>
        <h2 className="section-title">Until we say “I do”</h2>
      </Reveal>
      {t.done ? (
        <Reveal className="countdown-done">
          <p>Today, two become one. Praise the Lord!</p>
        </Reveal>
      ) : (
        <div className="countdown-grid">
          {t.parts.map((p, i) => (
            <Reveal key={p.label} className="countdown-cell" delay={i * 90}>
              <span className="countdown-value">{String(p.value).padStart(2, '0')}</span>
              <span className="countdown-label">{p.label}</span>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
