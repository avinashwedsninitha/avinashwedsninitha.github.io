import { useI18n } from '../i18n'
import { Cross, Divider } from './Ornaments'
import { Petals } from './Petals'
import { Bouquet, Garland } from './Florals'

const step = (i: number) => ({ '--i': i }) as React.CSSProperties

/** First page section: the painted couple on a soft watercolour wash, names in gold foil. */
export function Hero({ ready }: { ready: boolean }) {
  const { w: wedding, t } = useI18n()
  return (
    <header className={`story-hero ${ready ? 'is-ready' : ''}`} id="top">
      <div className="wash" aria-hidden>
        <span className="wash-a" />
        <span className="wash-b" />
        <span className="wash-c" />
      </div>
      <Garland className="garland-top" />
      <Bouquet corner="tl" size={200} style={{ top: 34 }} className="b-soft" />
      <Bouquet corner="tr" size={200} style={{ top: 34 }} className="b-soft" />
      <Bouquet corner="bl" size={250} />
      <Bouquet corner="br" size={250} />
      <Petals count={8} />

      <div className="story-hero-inner">
        <Cross className="story-cross hero-step" style={step(0)} />

        <div className="hero-art hero-step" style={step(1)}>
          <span className="hero-ring" aria-hidden />
          <img src={wedding.heroArt} alt={`${wedding.groom.name} and ${wedding.bride.name}`} fetchPriority="high" />
        </div>

        <h1 className="hero-names hero-step" style={step(2)}>
          <span className="gold-script">{wedding.groom.name}</span>
          <span className="gold-script amp">&amp;</span>
          <span className="gold-script">{wedding.bride.name}</span>
        </h1>
        <Divider className="hero-step" />
        <p className="hero-date hero-step" style={step(4)}>
          {wedding.dateLabel}
        </p>
        <p className="hero-city hero-step" style={step(5)}>
          {wedding.cityLabel}
        </p>
      </div>

      <a className="scroll-cue" href="#verse" aria-label={t.scrollDown}>
        <span />
      </a>
    </header>
  )
}
