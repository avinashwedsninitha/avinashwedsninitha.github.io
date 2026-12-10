import { wedding } from '../config'
import { Cross, Divider } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

export function Rsvp() {
  const { whatsapp, phones, message } = wedding.rsvp
  const wa = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}` : ''
  return (
    <section className="section rsvp" id="rsvp">
      <Bouquet corner="tr" size={240} />
      <Bouquet corner="bl" size={240} />
      <Reveal className="rsvp-card">
        <img className="rsvp-couple" src={wedding.closingCutout} alt="" loading="lazy" decoding="async" />
        <Cross className="rsvp-cross" />
        <p className="eyebrow">Kindly respond</p>
        <h2 className="section-title">Bless us with your presence</h2>
        <Divider />
        <p className="rsvp-text">{wedding.closing}</p>
        {(wa || phones.length > 0) && (
          <div className="rsvp-actions">
            {wa && (
              <a className="btn" href={wa} target="_blank" rel="noreferrer">
                Send wishes on WhatsApp
              </a>
            )}
            {phones.map((p) => (
              <a key={p.number} className="btn btn-ghost" href={`tel:${p.number}`}>
                Call {p.label}
              </a>
            ))}
          </div>
        )}
        <p className="rsvp-hosts">{wedding.hosts}</p>
        <p className="hashtag">{wedding.hashtag}</p>
      </Reveal>
    </section>
  )
}
