import { useEffect, useState } from 'react'
import type { Person } from '../config'
import { useI18n } from '../i18n'
import { downloadIcs, googleCalendarUrl } from '../lib/calendar'
import { Cross, Dove, EventIcon } from './Ornaments'
import { GothicFrame, GoldRule, WeddingRings } from './Glass'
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
  const { w: wedding } = useI18n()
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
    <section className="p-section p-countdown" id="countdown">
      <Reveal className="cd-art">
        <span className="cd-halo" aria-hidden />
        <img src={wedding.countdownCutout} alt={`${wedding.groom.name} and ${wedding.bride.name}`} loading="lazy" decoding="async" />
      </Reveal>
      <Heading eyebrow={t.cdEyebrow} title={t.cdTitle} />
      {left.done ? (
        <Reveal className="cd-done">{t.cdDone}</Reveal>
      ) : (
        <div className="cd-grid">
          {left.parts.map((v, i) => (
            <Reveal key={i} className="cd-pane" delay={i * 90}>
              <span className="cd-value">{String(v).padStart(2, '0')}</span>
              <span className="cd-label">{t.units[i]}</span>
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
      <span className="person-initial pearl-script" aria-hidden>
        {p.initial}
      </span>
      <p className="p-eyebrow">{p.role}</p>
      <h3>{p.fullName}</h3>
      <p className="person-parents">{p.parents}</p>
    </Reveal>
  )
}

export function Couple() {
  const { w: wedding, t } = useI18n()
  return (
    <section className="p-section p-couple" id="couple">
      <Heading eyebrow={t.coupleEyebrow} title={t.coupleTitle} />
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

/** One card for the whole day: date, order of the day, venue and who solemnizes it. */
export function Events() {
  const { w: wedding, t } = useI18n()
  const main = wedding.events[0]
  const last = wedding.events[wedding.events.length - 1]
  // the calendar entry covers the service and the lunch after it
  const whole = { ...main, end: last.end }
  const couple = `${wedding.groom.name} & ${wedding.bride.name}`
  const d = new Date(main.start)
  return (
    <section className="p-section p-events" id="events">
      <Heading eyebrow={t.eventsEyebrow} title={t.eventsTitle} />
      <Reveal as="article" className="day-card">
        <GothicFrame />
        <div className="day-arch">
          <span className="p-card-icon">
            <EventIcon kind="church" />
          </span>
        </div>

        <div className="day-date">
          <span>{d.toLocaleDateString(t.locale, { weekday: 'long' })}</span>
          <b>{d.getDate()}</b>
          <span>{d.toLocaleDateString(t.locale, { month: 'long', year: 'numeric' })}</span>
        </div>

        <ol className="day-order">
          {wedding.events.map((e, i) => (
            <li key={i}>
              <span className="day-time">{e.timeLabel}</span>
              <h3>{e.title}</h3>
              <p>{e.subtitle}</p>
            </li>
          ))}
        </ol>

        <div className="day-block">
          <p className="day-label">{t.venue}</p>
          <p className="day-venue">{main.venue}</p>
          <p className="day-address">{main.address}</p>
        </div>

        {main.officiants && (
          <div className="day-block">
            <p className="day-label">{t.solemnizedBy}</p>
            <div className="day-officiants">
              {main.officiants.map((o) => (
                <div key={o.name} className="day-officiant">
                  <p>{o.name}</p>
                  <span>{o.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {main.dressCode && (
          <p className="day-dress">
            {t.dressCode} · {main.dressCode}
          </p>
        )}

        <div className="p-actions">
          <a className="p-btn" href={main.mapUrl} target="_blank" rel="noreferrer">
            {t.directions}
          </a>
          <a className="p-btn p-btn-ghost" href={googleCalendarUrl(whole, couple)} target="_blank" rel="noreferrer">
            {t.addToCalendar}
          </a>
          <button className="p-btn p-btn-ghost" onClick={() => downloadIcs(whole, couple)}>
            .ics
          </button>
        </div>
      </Reveal>
    </section>
  )
}

/** Clergy and well-wishers from the printed card. */
export function Blessings() {
  const { w: wedding, t } = useI18n()
  if (!wedding.clergy.length && !wedding.compliments.length) return null
  return (
    <section className="p-section p-blessings" id="blessings">
      <Reveal className="cd-art bless-art">
        <span className="cd-halo" aria-hidden />
        <img src="images/couple-saree.webp" alt={`${wedding.groom.name} and ${wedding.bride.name}`} loading="lazy" decoding="async" />
      </Reveal>
      <Heading eyebrow={t.blessingsEyebrow} title={t.blessingsTitle} />
      <div className="bless-grid">
        {wedding.clergy.length > 0 && (
          <Reveal className="bless-panel">
            <Cross className="bless-cross" />
            <p className="day-label">{t.clergy}</p>
            <ul className="bless-list is-clergy">
              {wedding.clergy.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Reveal>
        )}
        {wedding.compliments.length > 0 && (
          <Reveal className="bless-panel" delay={120}>
            <Dove className="bless-dove" />
            <p className="day-label">{t.compliments}</p>
            <ul className="bless-list">
              {wedding.compliments.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"
    />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      d="M6.6 3.5h2.6l1.3 4-2 1.3a11 11 0 0 0 6.7 6.7l1.3-2 4 1.3v2.6a2 2 0 0 1-2 2A16.6 16.6 0 0 1 4.6 5.5a2 2 0 0 1 2-2z"
    />
  </svg>
)

export function Rsvp() {
  const { w: wedding, t } = useI18n()
  const { whatsapp, phones, message } = wedding.rsvp
  const wa = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}` : ''
  return (
    <section className="p-section p-rsvp" id="rsvp">
      <Reveal className="rsvp-card">
        <img className="rsvp-art" src={wedding.closingCutout} alt="" loading="lazy" decoding="async" />
        <Cross className="rsvp-cross" />
        <p className="p-eyebrow">{t.rsvpEyebrow}</p>
        <h2 className="p-title">{t.rsvpTitle}</h2>
        <GoldRule />
        <p className="rsvp-line">{wedding.closing}</p>
        {wa && (
          <a className="p-btn rsvp-wa" href={wa} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            {t.whatsapp}
          </a>
        )}
        {phones.length > 0 && (
          <div className="rsvp-phones">
            {phones.map((p) => (
              <a key={p.number} className="rsvp-phone" href={`tel:${p.number}`}>
                <span className="rsvp-phone-icon">
                  <PhoneIcon />
                </span>
                <span className="rsvp-phone-text">
                  <small>{t.call}</small>
                  <b>{p.label}</b>
                </span>
              </a>
            ))}
          </div>
        )}
        <div className="rsvp-hosts">
          <p className="day-label">{t.withLove}</p>
          <p className="rsvp-hosts-names">{wedding.hosts}</p>
        </div>
        <p className="p-hashtag">{wedding.hashtag}</p>
      </Reveal>
    </section>
  )
}

export function Footer() {
  const { w: wedding } = useI18n()
  return (
    <footer className="p-footer">
      <div className="footer-couple">
        <img
          src="images/couple-sofa.webp"
          alt={`${wedding.groom.name} and ${wedding.bride.name}`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <WeddingRings className="footer-rings" />
      <p className="footer-names">
        <span className="pearl-script">{wedding.groom.initial}</span>
        <em>&amp;</em>
        <span className="pearl-script">{wedding.bride.initial}</span>
      </p>
      <p>“{wedding.verse.text}”</p>
      <small>{wedding.verse.ref}</small>
    </footer>
  )
}
