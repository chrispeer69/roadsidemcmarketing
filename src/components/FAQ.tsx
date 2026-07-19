import { useState } from 'react'
import Section from './ui/Section'
import { FAQS } from '../data/site'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <Section id="faq" eyebrow="Questions, Answered" title="FAQ">
      <div className="mx-auto max-w-3xl divide-y divide-hair border-y border-hair">
        {FAQS.map((item, i) => {
          const isOpen = openIndex === i
          const panelId = `faq-panel-${i}`
          const btnId = `faq-btn-${i}`
          return (
            <div key={item.q}>
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-serif text-lg font-semibold text-ink">{item.q}</span>
                  <span
                    className={`shrink-0 text-2xl leading-none text-accent transition-transform duration-150 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} role="region" aria-labelledby={btnId} className="pb-5 pr-10">
                  <p className="leading-relaxed text-ink-soft">{item.a}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
