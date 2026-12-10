import { wedding } from '../config'
import { Monogram } from './Ornaments'
import { Garland } from './Florals'

export function Footer() {
  return (
    <footer className="footer">
      <Garland className="garland-top" />
      <Monogram a={wedding.groom.name} b={wedding.bride.name} />
      <p>“{wedding.verse.text}”</p>
      <small>{wedding.verse.ref}</small>
    </footer>
  )
}
