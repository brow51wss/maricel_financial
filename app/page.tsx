import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import Services from '@/components/services'
import About from '@/components/about'
import WhyUs from '@/components/why-us'
import Testimonials from '@/components/testimonials'
import FamilyCta from '@/components/family-cta'
import FAQ from '@/components/faq'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      {/* Wrapper gives the wave a positioned ancestor that matches the hero's height */}
      <div className="relative">
        <Hero />
        <div
          className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            style={{ display: 'block', width: '100%', height: '90px' }}
          >
            <path
              d="M0,45 C180,90 360,0 540,45 C720,90 900,0 1080,35 C1260,65 1380,20 1440,45 L1440,90 L0,90 Z"
              fill="white"
            />
          </svg>
        </div>
      </div>
      <Stats />
      <Services />
      <About />
      <WhyUs />
      <Testimonials />
      <FamilyCta />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
