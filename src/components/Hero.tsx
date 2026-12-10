import { wedding } from '../config'
import { Cross } from './Ornaments'
import { Petals } from './Petals'
import { Sparkles } from './Sparkles'

const step = (i: number) => ({ '--i': i }) as React.CSSProperties

/** Full-screen photo poster: the couple edge to edge, names over a soft dusk gradient. */
export function Hero({ ready }: { ready: boolean }) {
  const { portrait, landscape } = wedding.heroPhotos
  return (
    <header className={`poster ${ready ? 'is-ready' : ''}`} id="top">
      <picture className="poster-photo">
        <source media="(min-aspect-ratio: 1/1)" srcSet={landscape} />
        <img src={portrait} alt={`${wedding.groom.name} and ${wedding.bride.name}`} fetchPriority="high" />
      </picture>
      <div className="poster-shade" />
      <Petals count={12} />
      <Sparkles count={18} />

      <div className="poster-top hero-step" style={step(1)}>
        <Cross className="poster-cross" />
        <p>Together with their families</p>
      </div>

      <div className="poster-bottom">
        <p className="poster-invite hero-step" style={step(2)}>
          joyfully invite you to the Holy Matrimony of
        </p>
        <h1 className="poster-names hero-step" style={step(3)}>
          <span className="script-light shimmer">{wedding.groom.name}</span>
          <span className="script-gold amp">&amp;</span>
          <span className="script-light shimmer">{wedding.bride.name}</span>
        </h1>
        <div className="poster-meta hero-step" style={step(5)}>
          <span className="poster-line" />
          <p className="poster-date">{wedding.dateLabel}</p>
          <p className="poster-city">{wedding.cityLabel}</p>
        </div>
      </div>

      <a className="scroll-cue" href="#verse" aria-label="Scroll down">
        <span />
      </a>
    </header>
  )
}
