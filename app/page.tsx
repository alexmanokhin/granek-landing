import Hero from '@/components/Hero'
import WhatWeDo from '@/components/WhatWeDo'
import WhyItWorks from '@/components/WhyItWorks'
import Results from '@/components/Results'
import HowWeWork from '@/components/HowWeWork'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatWeDo />
      <WhyItWorks />
      <Results />
      <HowWeWork />
      <FinalCTA />
      <Footer />
    </main>
  )
}
