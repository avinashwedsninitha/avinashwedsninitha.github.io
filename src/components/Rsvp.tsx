import { useI18n } from '../i18n'
import { Cross, Divider } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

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
    <section className="section rsvp" id="rsvp">
      <Bouquet corner="tr" size={240} />
      <Bouquet corner="bl" size={240} />
      <Reveal className="rsvp-card">
        <img className="rsvp-couple" src={wedding.closingCutout} alt="" loading="lazy" decoding="async" />
        <Cross className="rsvp-cross" />
        <p className="eyebrow">{t.rsvpEyebrow}</p>
        <h2 className="section-title">{t.rsvpTitle}</h2>
        <Divider />
        <p className="rsvp-text">{wedding.closing}</p>
        {wa && (
          <a className="btn rsvp-wa" href={wa} target="_blank" rel="noreferrer">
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
        <p className="hashtag">{wedding.hashtag}</p>
      </Reveal>
    </section>
  )
}
