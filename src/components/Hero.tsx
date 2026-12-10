import { wedding } from '../config'
import { Cross, Divider, FloralSpray } from './Ornaments'
import { Petals } from './Petals'

export function Hero({ ready }: { ready: boolean }) {
  return (
    <header className={`hero ${ready ? 'is-ready' : ''}`} id="top">
      <div className="hero-bg" style={{ backgroundImage: `url(${wedding.heroPhoto})` }} />
      <div className="hero-veil" />
      <Petals />
      <FloralSpray className="hero-spray hero-spray-tl" />
      <FloralSpray className="hero-spray hero-spray-br" />

      <div className="hero-inner">
        <Cross className="hero-cross" />
        <p className="eyebrow hero-step" style={{ '--i': 1 } as React.CSSProperties}>
          In the name of the Father, the Son &amp; the Holy Spirit
        </p>
        <p className="hero-invite hero-step" style={{ '--i': 2 } as React.CSSProperties}>
          {wedding.invitationLine}
        </p>
        <h1 className="hero-names hero-step" style={{ '--i': 3 } as React.CSSProperties}>
          <span>{wedding.groom.name}</span>
          <span className="amp">&amp;</span>
          <span>{wedding.bride.name}</span>
        </h1>
        <Divider className="hero-step" />
        <p className="hero-date hero-step" style={{ '--i': 5 } as React.CSSProperties}>
          {wedding.dateLabel}
        </p>
        <p className="hero-city hero-step" style={{ '--i': 6 } as React.CSSProperties}>
          {wedding.cityLabel}
        </p>
      </div>

      <a className="scroll-cue" href="#verse" aria-label="Scroll down">
        <span />
      </a>
    </header>
  )
}
