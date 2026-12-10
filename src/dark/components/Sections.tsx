import { useEffect, useState } from 'react'
import { wedding, type Person } from '../config'
import { downloadIcs, googleCalendarUrl } from '../lib/calendar'
import { Cross, Dove, EventIcon } from './Ornaments'
import { Candle, GothicFrame, GoldRule } from './Glass'
import { Reveal } from './Reveal'

export function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="p-heading">
      <p className="p-eyebrow">{eyebrow}</p>
      <h2 className="p-title">{title}</h2>
      <GoldRule />
    </Reveal>
  )
}

export function Verse() {
  return (
    <section className="p-section p-verse" id="verse">
      <Reveal className="verse-card">
        <GothicFrame />
        <Dove className="p-dove" />
        <blockquote>
          <p>“{wedding.verse.text}”</p>
          <cite>{wedding.verse.ref}</cite>
        </blockquote>
      </Reveal>
    </section>
  )
}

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
    <section className="p-section p-countdown" id="countdown">
      <Reveal className="cd-art">
        <span className="cd-halo" aria-hidden />
        <img src={wedding.countdownCutout} alt={`${wedding.groom.name} and ${wedding.bride.name}`} loading="lazy" decoding="async" />
      </Reveal>
      <Heading eyebrow="Counting the days" title="Until we say “I do”" />
      {t.done ? (
        <Reveal className="cd-done">Today, two become one. Praise the Lord!</Reveal>
      ) : (
        <div className="cd-grid">
          {t.parts.map((p, i) => (
            <Reveal key={p.label} className="cd-pane" delay={i * 90}>
              <Candle delay={i * 0.4} />
              <span className="cd-value">{String(p.value).padStart(2, '0')}</span>
              <span className="cd-label">{p.label}</span>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}

function PersonCard({ p, tone }: { p: Person; tone: 'mint' | 'blush' }) {
  return (
    <Reveal className={`person-card tone-${tone}`} delay={tone === 'blush' ? 160 : 60}>
      <GothicFrame />
      <span className="person-initial pearl-script" aria-hidden>
        {p.name[0]}
      </span>
      <p className="p-eyebrow">{p.role}</p>
      <h3>{p.fullName}</h3>
      <p className="person-parents">{p.parents}</p>
    </Reveal>
  )
}

export function Couple() {
  return (
    <section className="p-section p-couple" id="couple">
      <Heading eyebrow="Two hearts, one faith" title="The Bride & Groom" />
      <Reveal className="couple-art">
        <span className="couple-halo" aria-hidden />
        <img src={wedding.coupleCutout} alt={`${wedding.groom.name} and ${wedding.bride.name}`} loading="lazy" decoding="async" />
      </Reveal>
      <div className="people">
        <PersonCard p={wedding.groom} tone="mint" />
        <span className="people-heart" aria-hidden>
          ♥
        </span>
        <PersonCard p={wedding.bride} tone="blush" />
      </div>
      <Reveal className="p-second-verse">
        <p>“{wedding.secondVerse.text}”</p>
        <cite>{wedding.secondVerse.ref}</cite>
      </Reveal>
    </section>
  )
}

export function Story() {
  if (!wedding.story.length) return null
  return (
    <section className="p-section p-story" id="story">
      <Heading eyebrow="By His grace" title="Our Story" />
      <Reveal className="story-art">
        <GothicFrame />
        <img src={wedding.storyCutout} alt={`${wedding.groom.name} and ${wedding.bride.name} showing their rings`} loading="lazy" decoding="async" />
      </Reveal>
      <ol className="p-timeline">
        {wedding.story.map((s, i) => (
          <Reveal as="li" key={i} className="p-moment" delay={i * 120}>
            <Candle className="moment-candle" delay={i * 0.5} />
            <span className="p-year">{s.year}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

export function Events() {
  const couple = `${wedding.groom.name} & ${wedding.bride.name}`
  return (
    <section className="p-section p-events" id="events">
      <Heading eyebrow="Save the date" title="Wedding Celebrations" />
      <div className="p-cards">
        {wedding.events.map((e, i) => {
          const d = new Date(e.start)
          return (
            <Reveal as="article" key={e.title} className="p-card" delay={i * 120}>
              <GothicFrame />
              <div className="p-card-arch">
                <span className="p-card-icon">
                  <EventIcon kind={e.icon} />
                </span>
              </div>
              <h3>{e.title}</h3>
              <p className="p-card-sub">{e.subtitle}</p>
              <div className="p-card-date">
                <span>{d.toLocaleDateString('en-GB', { weekday: 'long' })}</span>
                <b>{d.getDate()}</b>
                <span>{d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span>
              </div>
              <p className="p-card-time">{e.timeLabel}</p>
              <p className="p-card-venue">{e.venue}</p>
              <p className="p-card-address">{e.address}</p>
              {e.dressCode && <p className="p-card-dress">Dress code · {e.dressCode}</p>}
              <div className="p-actions">
                <a className="p-btn" href={e.mapUrl} target="_blank" rel="noreferrer">
                  Directions
                </a>
                <a className="p-btn p-btn-ghost" href={googleCalendarUrl(e, couple)} target="_blank" rel="noreferrer">
                  Add to calendar
                </a>
                <button className="p-btn p-btn-ghost" onClick={() => downloadIcs(e, couple)}>
                  .ics
                </button>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export function Rsvp() {
  const { whatsapp, phones, message } = wedding.rsvp
  const wa = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}` : ''
  return (
    <section className="p-section p-rsvp" id="rsvp">
      <Reveal className="rsvp-card">
        <GothicFrame />
        <img className="rsvp-art" src={wedding.closingCutout} alt="" loading="lazy" decoding="async" />
        <Cross className="rsvp-cross" />
        <p className="p-eyebrow">Kindly respond</p>
        <h2 className="p-title">Bless us with your presence</h2>
        <GoldRule />
        <p className="rsvp-line">{wedding.closing}</p>
        {(wa || phones.length > 0) && (
          <div className="p-actions">
            {wa && (
              <a className="p-btn" href={wa} target="_blank" rel="noreferrer">
                Send wishes on WhatsApp
              </a>
            )}
            {phones.map((p) => (
              <a key={p.number} className="p-btn p-btn-ghost" href={`tel:${p.number}`}>
                Call {p.label}
              </a>
            ))}
          </div>
        )}
        <p className="rsvp-hosts">{wedding.hosts}</p>
        <p className="p-hashtag">{wedding.hashtag}</p>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="p-footer">
      <div className="footer-candles">
        <Candle delay={0.2} />
        <Candle className="tall" />
        <Candle delay={0.6} />
      </div>
      <p className="footer-names">
        <span className="pearl-script">{wedding.groom.name[0]}</span>
        <em>&amp;</em>
        <span className="pearl-script">{wedding.bride.name[0]}</span>
      </p>
      <p>“{wedding.verse.text}”</p>
      <small>{wedding.verse.ref}</small>
    </footer>
  )
}
