import Hero from '../components/Hero'
import NameBand from '../components/NameBand'
import Problem from '../components/Problem'
import HowItWorks from '../components/HowItWorks'
import Coverage from '../components/Coverage'
import WhyRoadsideMC from '../components/WhyRoadsideMC'
import Testimonials from '../components/Testimonials'
import WhoItsFor from '../components/WhoItsFor'
import FAQ from '../components/FAQ'
import CloseCTA from '../components/CloseCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <NameBand />
      <Problem />
      <HowItWorks />
      <Coverage />
      <WhyRoadsideMC />
      <Testimonials />
      <WhoItsFor />
      <FAQ />
      <CloseCTA />
    </>
  )
}
