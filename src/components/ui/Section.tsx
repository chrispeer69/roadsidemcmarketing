import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  eyebrow?: string
  title?: ReactNode
  intro?: ReactNode
  children: ReactNode
  /** Alternate to white for banding sections. */
  tone?: 'canvas' | 'white'
  className?: string
  /** Center the header block (eyebrow/title/intro). */
  centered?: boolean
}

/**
 * Standard section wrapper: canvas background, constrained content width,
 * uppercase blue eyebrow above a serif headline. TowGrade rhythm.
 */
export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = 'canvas',
  className = '',
  centered = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${tone === 'white' ? 'bg-white border-y border-hair' : 'bg-canvas'} py-20 md:py-28 ${className}`}
    >
      <div className="container-content">
        {(eyebrow || title || intro) && (
          <header className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && (
              <h2 className="mt-4 font-serif text-3xl leading-tight text-ink md:text-4xl">
                {title}
              </h2>
            )}
            {intro && <div className="mt-5 text-lg leading-relaxed text-ink-soft">{intro}</div>}
          </header>
        )}
        <div className={eyebrow || title || intro ? 'mt-14' : ''}>{children}</div>
      </div>
    </section>
  )
}
