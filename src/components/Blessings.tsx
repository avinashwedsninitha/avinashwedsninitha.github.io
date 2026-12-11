import { useI18n } from '../i18n'
import { Cross, Divider, Dove } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

/** Clergy and well-wishers from the printed card. */
export function Blessings() {
  const { w: wedding, t } = useI18n()
  if (!wedding.clergy.length && !wedding.compliments.length) return null
  return (
    <section className="section blessings" id="blessings">
      <Bouquet corner="tl" size={190} className="b-soft" />
      <Bouquet corner="br" size={200} className="b-soft" />
      <Reveal>
        <p className="eyebrow">{t.blessingsEyebrow}</p>
        <h2 className="section-title">{t.blessingsTitle}</h2>
        <Divider />
      </Reveal>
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
