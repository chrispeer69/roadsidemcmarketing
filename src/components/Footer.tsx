import { Link } from 'react-router-dom'
import { NAV_LINKS, CONTACT, PORTAL_SIGN_IN, CONSUMER_APP_URL } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-hair bg-canvas">
      <div className="container-content py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="max-w-sm">
            <span className="font-serif text-lg font-bold text-ink">RoadsideMC</span>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              RoadsideMC — presented by CONVINI, Inc. · Powered by Blue Collar AI, Inc.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-soft transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-3 space-y-2 border-t border-line-light pt-3">
              <li>
                <a
                  href={PORTAL_SIGN_IN}
                  className="text-sm text-ink-soft transition-colors hover:text-accent"
                >
                  Partner portal
                </a>
              </li>
              <li>
                <a
                  href={CONSUMER_APP_URL}
                  className="text-sm text-ink-soft transition-colors hover:text-accent"
                >
                  The ROADSIDE app
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Contact
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-ink-soft transition-colors hover:text-accent"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}
                  className="text-ink-soft transition-colors hover:text-accent"
                >
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hair pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} CONVINI, Inc. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link to="/privacy" className="text-xs text-ink-muted transition-colors hover:text-accent">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-ink-muted transition-colors hover:text-accent">
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
