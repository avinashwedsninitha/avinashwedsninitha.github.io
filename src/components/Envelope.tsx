import { useState } from 'react'
import { wedding } from '../config'
import { Cross } from './Ornaments'

/** Opening screen: a sealed envelope that opens on tap (and starts the music). */
export function Envelope({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false)
  const [gone, setGone] = useState(false)

  if (gone) return null

  const open = () => {
    if (opening) return
    setOpening(true)
    onOpen()
    window.setTimeout(() => setGone(true), 1900)
  }

  return (
    <div className={`envelope-screen ${opening ? 'is-opening' : ''}`} role="dialog" aria-label="Open invitation">
      <div className="envelope-glow" />
      <button className="envelope" onClick={open} aria-label="Tap to open the invitation">
        <span className="envelope-back" />
        <span className="envelope-letter">
          <Cross className="envelope-cross" />
          <span className="envelope-names">
            {wedding.groom.name} <em>&amp;</em> {wedding.bride.name}
          </span>
        </span>
        <span className="envelope-front" />
        <span className="envelope-flap" />
        <span className="seal">
          <span>
            {wedding.groom.name[0]}
            <em>&amp;</em>
            {wedding.bride.name[0]}
          </span>
        </span>
      </button>
      <p className="envelope-hint">
        You are invited
        <span>Tap the seal to open</span>
      </p>
    </div>
  )
}
