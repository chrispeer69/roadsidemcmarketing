import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { NAV_LINKS, PORTAL_SIGN_IN } from '../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Resolve in-page anchors from any route (e.g. /privacy -> home + hash).
  function handleNav(href: string) {
    setOpen(false)
    if (href.startsWith('/#')) {
      const hash = href.slice(1) // "#how-it-works"
      if (location.pathname !== '/') {
        navigate('/' + hash)
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-canvas/95 backdrop-blur">
      <div className="container-content flex h-[72px] items-center justify-between gap-4">
        {/* Brand lockup */}
        <Link to="/" className="flex items-baseline gap-2" aria-label="RoadsideMC home">
          <span className="font-serif text-xl font-bold tracking-tight text-ink">RoadsideMC</span>
          <span className="hidden text-xs text-ink-muted sm:inline">presented by CONVINI, Inc.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                handleNav(link.href)
              }}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Existing partners are looking for their login, not a sales call.
              Give them it without making them scroll to the footer. */}
          <a
            href={PORTAL_SIGN_IN}
            className="hidden text-sm font-medium text-ink-soft transition-colors hover:text-accent lg:inline-flex"
          >
            Partner sign in
          </a>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault()
              handleNav('/#contact')
            }}
            className="btn-primary hidden sm:inline-flex"
          >
            Book a Call
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            className="btn-secondary px-3 py-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
              <span className="block h-0.5 w-5 bg-ink" />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-hair bg-canvas lg:hidden"
          aria-label="Mobile"
        >
          <div className="container-content flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNav(link.href)
                }}
                className="py-3 text-base font-medium text-ink-soft hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault()
                handleNav('/#contact')
              }}
              className="btn-primary mt-3"
            >
              Book a Call
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
