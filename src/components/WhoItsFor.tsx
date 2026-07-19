import Section from './ui/Section'
import { SEGMENTS } from '../data/site'

export default function WhoItsFor() {
  return (
    <Section
      id="who"
      eyebrow="Built For"
      title="Who it's for"
      tone="white"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SEGMENTS.map((segment) => (
          <div key={segment} className="card flex items-center p-8">
            <h3 className="font-serif text-xl font-semibold text-ink">{segment}</h3>
          </div>
        ))}
      </div>
      <p className="mt-10 font-serif text-2xl leading-relaxed text-ink">
        From midsize dealerships to national insurance programs.
      </p>
    </Section>
  )
}
