import { useState } from 'react'
import { wedding } from '../config'
import { Cross, RoseWindow } from './Ornaments'
import { Sparkles } from './Sparkles'

/** Opening screen: arched church doors that swing open on tap, flooding the screen with light. */
export function Doors({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false)
  const [gone, setGone] = useState(false)
  if (gone) return null

  const open = () => {
    if (opening) return
    setOpening(true)
    onOpen()
    window.setTimeout(() => setGone(true), 2600)
  }

  return (
    <div className={`doors-screen ${opening ? 'is-opening' : ''}`} role="dialog" aria-label="Open invitation">
      <Sparkles count={30} />
      <div className="doors-top">
        <p className="eyebrow">You are invited to the wedding of</p>
        <h1 className="doors-names">
          <span className="script-ink">{wedding.groom.name}</span>
          <span className="script-gold amp">&amp;</span>
          <span className="script-ink">{wedding.bride.name}</span>
        </h1>
      </div>

      <button className="doorway" onClick={open} aria-label="Tap to open the doors">
        <span className="doorway-light" />
        <span className="doorway-inner">
          <RoseWindow className="doorway-rose" glow={false} />
          <span className="door door-l">
            <span className="door-panel" />
            <span className="door-panel door-panel-low" />
            <span className="door-handle" />
          </span>
          <span className="door door-r">
            <span className="door-panel" />
            <span className="door-panel door-panel-low" />
            <span className="door-handle" />
          </span>
        </span>
        <Cross className="doorway-cross" />
      </button>

      <p className="doors-hint">
        <span className="tap-dot" /> Tap the doors to enter
      </p>
      <span className="doors-flash" />
    </div>
  )
}
