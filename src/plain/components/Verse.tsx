import { wedding } from '../config'
import { Dove } from './Ornaments'
import { Reveal } from './Reveal'

export function Verse() {
  return (
    <section className="section verse" id="verse">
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
