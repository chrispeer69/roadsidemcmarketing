import InquiryForm from './InquiryForm'

export default function CloseCTA() {
  return (
    <section id="contact" className="border-y border-hair bg-white py-20 md:py-28">
      <div className="container-content grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <p className="eyebrow">Get Started</p>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-ink md:text-4xl">
            Give your customers roadside worth remembering.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            Tell us about your program and we'll build a quote to fit your book of business. Prefer
            to talk it through? Book a call and we'll walk you through it.
          </p>
          <div className="mt-8">
            <a href="#contact" className="btn-primary">
              Book a Call
            </a>
          </div>
        </div>

        <div>
          <InquiryForm />
        </div>
      </div>
    </section>
  )
}
