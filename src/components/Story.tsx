import { wedding } from '../config'
import { Divider } from './Ornaments'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function Story() {
  if (!wedding.story.length) return null
  return (
    <section className="section story" id="story">
      <Reveal>
        <p className="eyebrow">By His grace</p>
        <h2 className="section-title">Our Story</h2>
        <Divider />
      </Reveal>
      <div className="story-layout">
        <Reveal className="story-photo-wrap">
          <Photo src={wedding.couplePhoto} alt={`${wedding.groom.name} & ${wedding.bride.name}`} className="story-photo" placeholder="Our photo" />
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
