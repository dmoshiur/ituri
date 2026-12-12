import type { ReactNode } from 'react'

/** Splits text into masked characters for GSAP char-reveal (aria-safe). */
export function Chars({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text} role="text">
      {text.split('').map((c, i) => (
        <span key={i} className="char-mask" aria-hidden="true">
          <span className="char inline-block will-change-transform">{c === ' ' ? '\u00A0' : c}</span>
        </span>
      ))}
    </span>
  )
}

/** Splits text into masked words for scroll-scrubbed manifesto reveals. */
export function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text} role="text">
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true"><span className="mword inline-block">{w}</span>{' '}</span>
      ))}
    </span>
  )
}

export function SceneTag({ n, label }: { n: string; label: string }) {
  return (
    <p className="scene-tag eyebrow flex items-center gap-4">
      <span className="text-ember">{n}</span><span className="h-px w-12 bg-paper/25" />{label}
    </p>
  )
}
export const _r: ReactNode = null
