import { useI18n } from '../i18n'
import { Dove } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

export function Verse() {
  const { w: wedding } = useI18n()
  return (
    <section className="section verse" id="verse">
      <Bouquet corner="tr" size={190} className="b-soft" />
      <Reveal className="verse-card">
        <Dove className="verse-dove" />
        <blockquote>
          <p>“{wedding.verse.text}”</p>
          <cite>{wedding.verse.ref}</cite>
        </blockquote>
      </Reveal>
    </section>
  )
}
