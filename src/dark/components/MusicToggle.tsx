import { useI18n } from '../i18n'

type Props = { playing: boolean; available: boolean; onToggle: () => void }

/** Speaker button: shows sound waves while music plays, a cross when muted. */
export function MusicToggle({ playing, available, onToggle }: Props) {
  const { t } = useI18n()
  if (!available) return null
  const label = playing ? t.pauseMusic : t.playMusic
  return (
    <button className={`music-toggle ${playing ? 'is-playing' : 'is-muted'}`} onClick={onToggle} aria-label={label} aria-pressed={!playing} title={label}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
        {playing ? (
          <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path className="wave w1" d="M15.2 9.4a3.6 3.6 0 0 1 0 5.2" />
            <path className="wave w2" d="M17.8 7a7 7 0 0 1 0 10" />
          </g>
        ) : (
          <path d="M15.5 9.5l5 5M20.5 9.5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        )}
      </svg>
    </button>
  )
}
