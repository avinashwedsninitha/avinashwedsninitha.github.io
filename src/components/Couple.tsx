import { wedding, type Person } from '../config'
import { Divider } from './Ornaments'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

function PersonCard({ p, side }: { p: Person; side: 'left' | 'right' }) {
  return (
    <Reveal className={`person person-${side}`} delay={side === 'right' ? 150 : 0}>
      <div className="arch">
        <Photo src={p.photo} alt={p.fullName} className="arch-photo" placeholder={p.name[0]} />
      </div>
      <p className="eyebrow">{p.role}</p>
      <h3 className="person-name">{p.fullName}</h3>
      <p className="person-parents">{p.parents}</p>
    </Reveal>
  )
}

export function Couple() {
  return (
    <section className="section couple" id="couple">
      <Reveal>
        <p className="eyebrow">Two hearts, one faith</p>
        <h2 className="section-title">The Bride &amp; Groom</h2>
        <Divider />
      </Reveal>
      <div className="couple-grid">
        <PersonCard p={wedding.groom} side="left" />
        <div className="couple-and" aria-hidden>
          &amp;
        </div>
        <PersonCard p={wedding.bride} side="right" />
      </div>
      <Reveal className="second-verse">
        <p>“{wedding.secondVerse.text}”</p>
        <cite>{wedding.secondVerse.ref}</cite>
      </Reveal>
    </section>
  )
}
