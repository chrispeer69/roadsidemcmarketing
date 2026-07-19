import Section from './ui/Section'
import { HOW_IT_WORKS } from '../data/site'

export default function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="Three Steps"
      title="How it works"
      tone="white"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {HOW_IT_WORKS.map((item) => (
          <div key={item.step} className="card p-8">
            <span className="font-serif text-4xl font-bold text-accent">{item.step}</span>
            <h3 className="mt-4 font-serif text-xl font-semibold text-ink">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{item.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
