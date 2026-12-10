import { useEffect, useState, type RefObject } from 'react'
import { wedding } from '../config'
import type { PetalScene } from '../scene/PetalScene'

type Status = 'pending' | 'ok' | 'fail'

/**
 * Opening screen: closed church doors. Gold light gathers on them into a
 * cross, then the couple's monogram; the names and date appear beneath.
 * A tap swings the doors open, light floods through and the invitation
 * is waiting inside.
 */
export function Intro({ scene, status, onOpen }: { scene: RefObject<PetalScene | null>; status: Status; onOpen: () => void }) {
  const [stage, setStage] = useState(0) // 0 start · 1 cross · 2 monogram · 3 words · 4 hint
  const [opening, setOpening] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (status === 'pending') return
    if (status === 'fail') {
      setStage(4)
      return
    }
    const s = scene.current
    const timers = [
      window.setTimeout(() => {
        s?.formCross()
        setStage(1)
      }, 400),
      window.setTimeout(() => {
        s?.formMonogram()
        setStage(2)
      }, 3700),
      window.setTimeout(() => setStage(3), 5600),
      window.setTimeout(() => setStage(4), 6600),
    ]
    return () => timers.forEach(window.clearTimeout)
  }, [status, scene])

  if (gone) return null

  const open = () => {
    if (opening || status === 'pending') return
    setOpening(true)
    // If the guest taps early, finish the shapes on the way out.
    scene.current?.formCross(0.6)
    scene.current?.formMonogram(0.9)
    scene.current?.burst(2.6)
    onOpen()
    window.setTimeout(() => setGone(true), 3200)
  }

  return (
    <div
      className={`intro stage-${stage} ${status === 'fail' ? 'no-gl' : ''} ${opening ? 'is-opening' : ''}`}
      role="button"
      tabIndex={0}
      aria-label="Tap to open the invitation"
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open()}
    >
      <div className="doors" aria-hidden>
        {['l', 'r'].map((side) => (
          <div key={side} className={`door door-${side}`}>
            <span className="panel panel-top" />
            <span className="panel panel-bottom" />
            <span className="ring" />
          </div>
        ))}
        <span className="seam" />
        <span className="flood" />
      </div>

      <p className="intro-top">In the name of the Father, the Son &amp; the Holy Spirit</p>

      {status === 'fail' && (
        <p className="intro-mono" aria-hidden>
          A<em>&amp;</em>N
        </p>
      )}

      <div className="intro-words">
        <h1 className="intro-names">
          <span className="pearl-script">{wedding.groom.name}</span>
          <span className="intro-amp">&amp;</span>
          <span className="pearl-script">{wedding.bride.name}</span>
        </h1>
        <p className="intro-date">13 · January · 2027</p>
      </div>

      <p className="intro-hint">
        <span className="hint-dot" /> Tap to open your invitation
      </p>
    </div>
  )
}
