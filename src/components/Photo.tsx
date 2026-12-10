import { useState } from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  /** Text shown in the placeholder until the real photo is added. */
  placeholder?: string
}

/** Image that falls back to a soft, framed placeholder when the file is missing. */
export function Photo({ src, alt, className = '', placeholder }: Props) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div className={`photo-placeholder ${className}`} role="img" aria-label={alt}>
        <span>{placeholder ?? alt}</span>
      </div>
    )
  }
  return <img className={className} src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
}
