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

      {/* Floating Messenger button */}
      <a
        href="https://www.messenger.com/t/100063877670048"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Maricel on Messenger"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-transform duration-200 hover:scale-110"
        style={{
          background: 'linear-gradient(135deg, #0099FF 0%, #A033FF 100%)',
        }}
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.936 1.47 5.551 3.773 7.258V22l3.451-1.895C10.06 20.352 11.014 20.5 12 20.5c5.523 0 10-4.145 10-9.257C22 6.145 17.523 2 12 2zm1.024 12.458-2.547-2.718-4.97 2.718 5.469-5.81 2.607 2.718 4.91-2.718-5.469 5.81z"/>
        </svg>
      </a>
    </main>
  )
}
