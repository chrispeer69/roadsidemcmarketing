import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface LegalLayoutProps {
  title: string
  lastUpdated: string
  children: ReactNode
}

/**
 * Long-form reader layout for legal pages. Same TowGrade type system,
 * constrained measure for readability, styled headings/lists.
 */
export default function LegalLayout({ title, lastUpdated, children }: LegalLayoutProps) {
  // Legal pages should open at the top, not wherever the home scroll was.
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${title} — RoadsideMC`
  }, [title])

  return (
    <div className="bg-canvas">
      <div className="container-content max-w-3xl py-16 md:py-20">
        <Link to="/" className="text-sm font-medium text-accent hover:text-accent-hover">
          ← Back to home
        </Link>

        <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-ink">{title}</h1>
        <p className="mt-3 text-sm text-ink-muted">Last updated: {lastUpdated}</p>
        <p className="mt-4 inline-block rounded-md border border-hair bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Draft — pending final legal review
        </p>

        <div className="legal-body mt-10">{children}</div>
      </div>
    </div>
  )
}
