import type { Person } from '../config'
import { useI18n } from '../i18n'
import { Divider, FloralSpray } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

function PersonText({ p, side }: { p: Person; side: 'left' | 'right' }) {
  return (
    <Reveal className={`person person-${side}`} delay={side === 'right' ? 200 : 100}>
      <span className="person-initial script-gold" aria-hidden>
        {p.initial}
      </span>
      <p className="eyebrow">{p.role}</p>
      <h3 className="person-name">{p.fullName}</h3>
      <p className="person-parents">{p.parents}</p>
    </Reveal>
  )
}

export function Couple() {
  const { w: wedding, t } = useI18n()
  return (
    <section className="section couple" id="couple">
      <Bouquet corner="tr" size={210} className="b-soft" />
      <Bouquet corner="bl" size={210} className="b-soft" />
      <Reveal>
        <p className="eyebrow">{t.coupleEyebrow}</p>
        <h2 className="section-title">{t.coupleTitle}</h2>
        <Divider />
      </Reveal>
      <div className="couple-grid">
        <PersonText p={wedding.groom} side="left" />
        <Reveal className="couple-portrait">
          <div className="portrait-arch" />
          <FloralSpray className="portrait-spray portrait-spray-l" />
          <FloralSpray className="portrait-spray portrait-spray-r" />
          <img src={wedding.coupleCutout} alt={`${wedding.groom.name} and ${wedding.bride.name}`} loading="lazy" decoding="async" />
        </Reveal>
        <PersonText p={wedding.bride} side="right" />
      </div>
      <Reveal className="second-verse">
        <p>“{wedding.secondVerse.text}”</p>
        <cite>{wedding.secondVerse.ref}</cite>
      </Reveal>
    </section>
  )
}
