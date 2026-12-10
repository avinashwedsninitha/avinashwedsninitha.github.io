type Props = { playing: boolean; available: boolean; onToggle: () => void }

export function MusicToggle({ playing, available, onToggle }: Props) {
  if (!available) return null
  return (
    <button className={`music-toggle ${playing ? 'is-playing' : ''}`} onClick={onToggle} aria-label={playing ? 'Pause music' : 'Play music'}>
      <span className="bars" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  )
}
