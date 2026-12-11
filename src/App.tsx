import { useEffect, useRef, useState } from 'react'
import { wedding } from './config'
import { Envelope } from './components/Envelope'
import { Hero } from './components/Hero'
import { Verse } from './components/Verse'
import { Countdown } from './components/Countdown'
import { Couple } from './components/Couple'
import { Events } from './components/Events'
import { Gallery } from './components/Gallery'
import { Rsvp } from './components/Rsvp'
import { Blessings } from './components/Blessings'
import { Footer } from './components/Footer'
import { MusicToggle } from './components/MusicToggle'
import { WeddingMusic } from './shared/music'
import { SoundGate } from './shared/SoundGate'
import { LangToggle } from './i18n'

export default function App() {
  const music = useRef<WeddingMusic | null>(null)
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  // the intro waits for "Tap to begin" so its music can play from the start
  const [begun, setBegun] = useState(false)

  // Keep the page from scrolling behind the envelope.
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
      {begun && (
        <Envelope
          onOpen={() => {
            play()
            window.setTimeout(() => setOpened(true), 1200)
          }}
        />
      )}
      <SoundGate
        music={music}
        onBegin={() => {
          setBegun(true)
        }}
      />
      <LangToggle />
      <MusicToggle playing={playing} available onToggle={toggle} />
      <main>
        <Hero ready={opened} />
        <Verse />
        <Countdown />
        <Couple />
        <Events />
        <Gallery />
        <Blessings />
        <Rsvp />
      </main>
      <Footer />
    </>
  )
}
