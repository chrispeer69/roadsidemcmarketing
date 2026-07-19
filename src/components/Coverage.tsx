import Section from './ui/Section'
import { COVERAGE_TIERS, PRIORITY_SERVICE, SERVICE_RANGE } from '../data/site'

export default function Coverage() {
  return (
    <Section
      id="coverage"
      eyebrow="Coverage"
      title="What's covered"
    >
      {/* Tiers */}
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {COVERAGE_TIERS.map((tier) => (
          <div key={tier} className="card p-6 text-center">
            <h3 className="font-serif text-xl font-semibold text-ink">{tier}</h3>
            <p className="mt-2 text-sm text-ink-muted">details available on request</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Priority service */}
        <div className="card p-8">
          <h3 className="font-serif text-lg font-semibold text-ink">Priority service</h3>
          <ul className="mt-5 divide-y divide-hair">
            {PRIORITY_SERVICE.map((row) => (
              <li key={row.label} className="flex items-center justify-between gap-4 py-3">
                <span className="text-ink-soft">{row.label}</span>
                <span className="whitespace-nowrap text-sm font-semibold text-accent">
                  {row.level}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Service range */}
        <div className="card p-8">
          <h3 className="font-serif text-lg font-semibold text-ink">Service range</h3>
          <ul className="mt-5 divide-y divide-hair">
            {SERVICE_RANGE.map((row) => (
              <li key={row.label} className="flex items-center justify-between gap-4 py-3">
                <span className="text-ink-soft">{row.label}</span>
                <span
                  className={`whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-semibold ${
                    row.status === 'Live'
                      ? 'border-accent/30 bg-accent/5 text-accent'
                      : 'border-hair bg-canvas text-ink-muted'
                  }`}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
