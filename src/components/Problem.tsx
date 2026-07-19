import Section from './ui/Section'

export default function Problem() {
  return (
    <Section id="problem" eyebrow="The Legacy Model Is Broken">
      <div className="max-w-3xl">
        <p className="font-serif text-2xl leading-relaxed text-ink md:text-3xl">
          Traditional motor clubs squeeze the towing operator to protect their own margin.
          Underpaid operators deliver slower, weaker service — and your customer blames you.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft">
          Same rates since 2019. No incentive to do better. The margin isn't reaching the road.
          It's sitting with the middleman.
        </p>
      </div>
    </Section>
  )
}
