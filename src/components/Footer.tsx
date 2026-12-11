import { useI18n } from '../i18n'
import { Monogram } from './Ornaments'
import { Garland } from './Florals'

export function Footer() {
  const { w: wedding } = useI18n()
  return (
    <footer className="footer">
      <Garland className="garland-top" />
      <Monogram a={wedding.groom.initial} b={wedding.bride.initial} />
      <p>“{wedding.verse.text}”</p>
      <small>{wedding.verse.ref}</small>
    </footer>
  )
}
