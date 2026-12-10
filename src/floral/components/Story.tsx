import { wedding } from '../config'
import { Divider } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet } from './Florals'

export function Story() {
  if (!wedding.story.length) return null
  return (
    <section className="section story" id="story">
      <Bouquet corner="tl" size={180} className="b-soft" />
      <Reveal>
        <p className="eyebrow">By His grace</p>
        <h2 className="section-title">Our Story</h2>
        <Divider />
      </Reveal>
      <div className="story-layout">
        <Reveal className="story-photo-wrap">
          <span className="story-halo" aria-hidden />
          <img
            className="story-photo"
            src={wedding.storyCutout}
            alt={`${wedding.groom.name} and ${wedding.bride.name} showing their rings`}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <ol className="timeline">
          {wedding.story.map((s, i) => (
            <Reveal as="li" key={i} className="timeline-item" delay={i * 120}>
              <span className="timeline-year">{s.year}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
