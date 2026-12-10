import { wedding } from '../config'
import { Dove } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

export function Verse() {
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
