import type { CSSProperties } from 'react'
import { wedding } from '../config'
import { Cross } from './Ornaments'
import { Candle, GothicFrame, GoldRule, Rays } from './Glass'

const step = (i: number) => ({ '--i': i }) as CSSProperties

/** Hero: the couple at the altar, framed by a gothic arch of gold line and two candles. */
export function Hero({ ready }: { ready: boolean }) {
  return (
    <header className={`p-hero ${ready ? 'is-ready' : ''}`} id="top">
      <Rays />
      <div className="p-hero-inner">
        <p className="p-eyebrow h-step" style={step(0)}>
          <Cross className="inline-cross" /> Together with their families
        </p>

        <div className="hero-stage h-step" style={step(1)}>
          <GothicFrame className="hero-arch" />
          <span className="hero-halo" aria-hidden />
          <Candle className="hero-candle left" />
          <Candle className="hero-candle right" delay={0.7} />
          <img className="hero-art" src={wedding.heroArt} alt={`${wedding.groom.name} and ${wedding.bride.name}`} />
        </div>

        <h1 className="p-names h-step" style={step(2)}>
          <span className="pearl-script">{wedding.groom.name}</span>
          <span className="p-amp">&amp;</span>
          <span className="pearl-script">{wedding.bride.name}</span>
        </h1>

        <p className="p-invite h-step" style={step(3)}>
          request the honour of your presence at their Holy Matrimony
        </p>
        <div className="h-step" style={step(4)}>
          <GoldRule />
        </div>
        <p className="p-date h-step" style={step(5)}>
          {wedding.dateLabel}
        </p>
        <p className="p-city h-step" style={step(6)}>
          {wedding.cityLabel}
        </p>
      </div>

      <a className="p-scroll" href="#verse" aria-label="Scroll down">
        <span />
      </a>
    </header>
  )
}
