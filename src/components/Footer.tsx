import { wedding } from '../config'
import { Monogram } from './Ornaments'

export function Footer() {
  return (
    <footer className="footer">
      <Monogram a={wedding.groom.name} b={wedding.bride.name} />
      <p>“{wedding.verse.text}”</p>
      <small>{wedding.verse.ref}</small>
    </footer>
  )
}
