import { wedding } from '../config'
import { Cross, Divider, FloralSpray, RoseWindow } from './Ornaments'
import { Petals } from './Petals'
import { Sparkles } from './Sparkles'

const step = (i: number) => ({ '--i': i }) as React.CSSProperties

export function Hero({ ready }: { ready: boolean }) {
  return (
    <header className={`hero ${ready ? 'is-ready' : ''}`} id="top">
      <div className="hero-rays" aria-hidden />
      <Sparkles />
      <Petals count={14} />

      <div className="hero-inner">
        <div className="hero-head hero-step" style={step(0)}>
          <Cross className="hero-cross" />
          <p className="eyebrow">In the name of the Father, the Son &amp; the Holy Spirit</p>
        </div>

        <div className="hero-portrait hero-step" style={step(1)}>
          <RoseWindow className="hero-rose" />
          <div className="hero-arch" />
          <img src={wedding.heroCutout} alt={`${wedding.groom.name} and ${wedding.bride.name}`} fetchPriority="high" />
          <FloralSpray className="hero-spray hero-spray-l" />
          <FloralSpray className="hero-spray hero-spray-r" />
        </div>

        <div className="hero-text">
          <p className="hero-invite hero-step" style={step(2)}>
            {wedding.invitationLine}
          </p>
          <h1 className="hero-names hero-step" style={step(3)}>
            <span className="script-ink shimmer">{wedding.groom.name}</span>
            <span className="script-gold amp">&amp;</span>
            <span className="script-ink shimmer">{wedding.bride.name}</span>
          </h1>
          <Divider className="hero-step" />
          <p className="hero-date hero-step" style={step(5)}>
            {wedding.dateLabel}
          </p>
          <p className="hero-city hero-step" style={step(6)}>
            {wedding.cityLabel}
          </p>
        </div>
      </div>

      <a className="scroll-cue" href="#verse" aria-label="Scroll down">
        <span />
      </a>
    </header>
  )
}
