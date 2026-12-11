import { useEffect, useRef, useState } from 'react'
import { wedding } from './config'
import { CathedralScene } from './scene/CathedralScene'
import { Intro } from './components/Intro'
import { Hero } from './components/Hero'
import { Blessings, Countdown, Couple, Events, Footer, Rsvp, Verse } from './components/Sections'
import { Gallery } from './components/Gallery'
import { MusicToggle } from './components/MusicToggle'
import { WeddingMusic } from '../shared/music'
import { SoundGate } from '../shared/SoundGate'
import { LangToggle } from './i18n'

export default function App() {
  const music = useRef<WeddingMusic | null>(null)
  const canvas = useRef<HTMLCanvasElement | null>(null)
  const scene = useRef<CathedralScene | null>(null)
  const [status, setStatus] = useState<'pending' | 'ok' | 'fail'>('pending')
  const [dawn, setDawn] = useState(false)
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  // the intro waits for "Tap to begin" so its music can play from the start
  const [begun, setBegun] = useState(false)

  // Start the light scene (falls back to plain text if WebGL is unavailable).
  useEffect(() => {
    let s: CathedralScene | null = null
    try {
      s = new CathedralScene(canvas.current!)
      scene.current = s
      s.build().then(
        () => setStatus('ok'),
        () => setStatus('fail'),
      )
    } catch {
      setStatus('fail')
    }
    return () => {
      s?.dispose()
      scene.current = null
    }
  }, [])

  // Always open at the top: a reload mid-page would otherwise show sections through the intro.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  // Keep the page from scrolling behind the intro.
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])

  // The organ starts as early as the browser allows (page load, or the first tap anywhere).
  useEffect(() => {
    const m = new WeddingMusic(wedding.music, setPlaying)
    music.current = m
    m.start()
    return () => m.dispose()
  }, [])

  // the opening tap also counts as a tap, unless the guest has muted the music
  const play = () => music.current?.start()

  const toggle = () => {
    const m = music.current
    if (!m) return
    if (m.playing) m.pause()
    else m.resume()
  }

  return (
    <>
      <div className={`sky ${dawn ? 'is-dawn' : ''}`} aria-hidden>
        <span className="sky-dusk" />
        <span className="sky-dawn" />
      </div>
      <canvas ref={canvas} className={`petal-canvas ${opened ? '' : 'is-front'}`} aria-hidden />

      {begun && (
        <Intro
          scene={scene}
          status={status}
          onOpen={() => {
            play()
            setDawn(true)
            window.setTimeout(() => setOpened(true), 1100)
          }}
        />
      )}
      <SoundGate
        music={music}
        onBegin={() => {
          scene.current?.restart()
          setBegun(true)
        }}
      />
      <LangToggle />
      <MusicToggle playing={playing} available onToggle={toggle} />
      <main className={opened ? '' : 'behind-intro'}>
        <Hero ready={opened} />
        <Verse />
        <Countdown />
        <Couple />
        <Events />
        <Gallery />
        <Blessings />
        <Rsvp />
      </main>
      <div className={opened ? '' : 'behind-intro'}>
        <Footer />
      </div>
    </>
  )
}
