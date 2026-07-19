import Section from './ui/Section'
import { WHY_POINTS } from '../data/site'

export default function WhyRoadsideMC() {
  return (
    <Section
      id="why"
      eyebrow="The Difference"
      title="Why RoadsideMC"
      tone="white"
      intro={
        <>
          Built by a towing company owner. Powered by the US Tow Alliance — a network of operators
          with real market strength, not scattered vendors fighting for scraps.
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        {WHY_POINTS.map((point) => (
          <div key={point.title} className="card p-8">
            <h3 className="font-serif text-xl font-semibold text-ink">{point.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{point.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
