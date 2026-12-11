import { useEffect, useState } from 'react'
import { wedding } from '../config'
import { useI18n } from '../i18n'
import { Divider } from './Ornaments'
import { Reveal } from './Reveal'

/** Loads the configured photos and shows only the ones that exist. */
function useAvailable(srcs: string[]) {
  const [ok, setOk] = useState<string[] | null>(null)
  useEffect(() => {
    let alive = true
    Promise.all(
      srcs.map(
        (src) =>
          new Promise<string | null>((res) => {
            const img = new Image()
            img.onload = () => res(src)
            img.onerror = () => res(null)
            img.src = src
          }),
      ),
    ).then((r) => alive && setOk(r.filter((x): x is string => !!x)))
    return () => {
      alive = false
    }
  }, [srcs])
  return ok
}

export function Gallery() {
  const { t } = useI18n()
  const photos = useAvailable(wedding.gallery)
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (open === null || !photos) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i! + 1) % photos.length)
      if (e.key === 'ArrowLeft') setOpen((i) => (i! - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, photos])

  if (photos === null) return null
  const placeholders = photos.length === 0

  return (
    <section className="section gallery" id="gallery">
      <Reveal>
        <p className="eyebrow">{t.galleryEyebrow}</p>
        <h2 className="section-title">{t.galleryTitle}</h2>
        <Divider />
      </Reveal>
      <div className="gallery-grid">
        {placeholders
          ? Array.from({ length: 6 }, (_, i) => (
              <Reveal key={i} className="gallery-item" delay={i * 70}>
                <div className="photo-placeholder">
                  <span>
                    {t.photo} {i + 1}
                  </span>
                </div>
              </Reveal>
            ))
          : photos.map((src, i) => (
              <Reveal key={src} className="gallery-item" delay={i * 70}>
                <button onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}`}>
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </button>
              </Reveal>
            ))}
      </div>

      {open !== null && photos.length > 0 && (
        <div className="lightbox" role="dialog" aria-modal onClick={() => setOpen(null)}>
          <img src={photos[open]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>
            ×
          </button>
          {photos.length > 1 && (
            <>
              <button
                className="lightbox-nav prev"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation()
                  setOpen((open - 1 + photos.length) % photos.length)
                }}
              >
                ‹
              </button>
              <button
                className="lightbox-nav next"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation()
                  setOpen((open + 1) % photos.length)
                }}
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </section>
  )
}
