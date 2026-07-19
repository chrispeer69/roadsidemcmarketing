import { AUTO_BRANDS, INSURERS } from '../data/site'

/**
 * The ONE permitted animation: a slow right-to-left marquee of TEXT names.
 * Names are duplicated once so the -50% translate loops seamlessly.
 * Pauses on hover; frozen entirely under prefers-reduced-motion.
 * These are NOT partners/endorsers — see disclaimer below.
 */
export default function NameBand() {
  const names = [...AUTO_BRANDS, ...INSURERS]
  const track = [...names, ...names]

  return (
    <section className="border-b border-hair bg-white py-16" aria-label="Brands our covered customers drive and carry">
      <div className="container-content">
        <p className="eyebrow text-center">
          Built to Serve Customers of the Brands They Drive and Insure
        </p>
      </div>

      {/* Full-bleed marquee */}
      <div className="group relative mt-8 overflow-hidden">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

        <div
          className="flex w-max animate-marquee items-center whitespace-nowrap group-hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {track.map((name, i) => (
            <span key={i} className="flex items-center">
              <span className="px-8 font-serif text-2xl text-ink-soft md:text-3xl">{name}</span>
              <span className="text-hair">·</span>
            </span>
          ))}
        </div>

        {/* Accessible, static list for screen readers / no-JS. */}
        <p className="sr-only">
          Brands include: {names.join(', ')}.
        </p>
      </div>

      <div className="container-content">
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-ink-muted">
          Brand names shown are the vehicles and insurers our covered customers drive and carry.
          RoadsideMC is independent and not affiliated with or endorsed by these companies.
        </p>
      </div>
    </section>
  )
}
