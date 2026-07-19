import Button from './ui/Button'

export default function Hero() {
  return (
    <section className="border-b border-hair bg-canvas">
      <div className="container-content py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          <p className="eyebrow">White-Label Roadside, Done Right</p>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.08] text-ink sm:text-5xl md:text-6xl">
            Roadside your customers actually feel good about.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">
            RoadsideMC runs your white-label roadside program on a network built operator-first — so
            the person at the vehicle gets faster, better service, every time.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact">Request Information</Button>
            <Button href="#contact" variant="secondary">
              Book a Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
