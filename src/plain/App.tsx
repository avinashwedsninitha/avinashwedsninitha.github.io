import { useEffect, useRef, useState } from 'react'
import { wedding } from './config'
import { Calligraphy } from './components/Calligraphy'
import { Hero } from './components/Hero'
import { Verse } from './components/Verse'
import { Countdown } from './components/Countdown'
import { Couple } from './components/Couple'
import { Story } from './components/Story'
import { Events } from './components/Events'
import { Gallery } from './components/Gallery'
import { Rsvp } from './components/Rsvp'
import { Footer } from './components/Footer'
import { MusicToggle } from './components/MusicToggle'

export default function App() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [hasMusic, setHasMusic] = useState(false)

  // Keep the page from scrolling behind the envelope.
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
      <Calligraphy
        onOpen={() => {
          play()
          window.setTimeout(() => setOpened(true), 700)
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
