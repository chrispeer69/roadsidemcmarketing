import Section from './ui/Section'
import { TESTIMONIALS } from '../data/site'

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="What People Are Saying"
      title="From the people at the road"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.author} className="card flex flex-col p-8">
            <blockquote className="flex-1 text-ink-soft">
              <p className="leading-relaxed">“{t.quote}”</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-hair pt-6">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-sm font-semibold text-white"
                aria-hidden="true"
              >
                {t.initials}
              </span>
              <span className="text-sm font-semibold text-ink">{t.author}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
