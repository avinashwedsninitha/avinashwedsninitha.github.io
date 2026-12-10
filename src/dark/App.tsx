import { useEffect, useRef, useState } from 'react'
import { wedding } from './config'
import { CathedralScene } from './scene/CathedralScene'
import { Intro } from './components/Intro'
import { Hero } from './components/Hero'
import { Countdown, Couple, Events, Footer, Rsvp, Story, Verse } from './components/Sections'
import { Gallery } from './components/Gallery'
import { MusicToggle } from './components/MusicToggle'

export default function App() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const canvas = useRef<HTMLCanvasElement | null>(null)
  const scene = useRef<CathedralScene | null>(null)
  const [status, setStatus] = useState<'pending' | 'ok' | 'fail'>('pending')
  const [dawn, setDawn] = useState(false)
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [hasMusic, setHasMusic] = useState(false)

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

  // Only animate the scene while it can be seen (intro or hero on screen).
  useEffect(() => {
    if (!opened) return
    const hero = document.getElementById('top')
    if (!hero) return
    const io = new IntersectionObserver(([e]) => scene.current?.setActive(e.isIntersecting), { threshold: 0 })
    io.observe(hero)
    return () => io.disconnect()
  }, [opened])

  // Keep the page from scrolling behind the intro.
  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])

  const play = () => {
    const a = audio.current
    if (!a) return
    a.volume = 0.55
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }

  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) play()
    else {
      a.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      {wedding.music && (
        <audio ref={audio} src={wedding.music} loop preload="auto" onCanPlay={() => setHasMusic(true)} />
      )}
      <div className={`sky ${dawn ? 'is-dawn' : ''}`} aria-hidden>
        <span className="sky-dusk" />
        <span className="sky-dawn" />
      </div>
      <canvas ref={canvas} className={`petal-canvas ${opened ? '' : 'is-front'}`} aria-hidden />

      <Intro
        scene={scene}
        status={status}
        onOpen={() => {
          play()
          setDawn(true)
          window.setTimeout(() => setOpened(true), 1100)
        }}
      />
      <MusicToggle playing={playing} available={hasMusic && opened} onToggle={toggle} />
      <main>
        <Hero ready={opened} />
        <Verse />
        <Countdown />
        <Couple />
        <Story />
        <Events />
        <Gallery />
        <Rsvp />
      </main>
      <Footer />
    </>
  )
}
