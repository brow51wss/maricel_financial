'use client'

import { ArrowRight } from 'lucide-react'

export default function FamilyCta() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden" aria-label="Family financial security">
      {/* Full-cover background image */}
      <img
        src="/silhouette.webp"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(17,17,17,0.55) 0%, rgba(17,17,17,0.72) 60%, rgba(17,17,17,0.88) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative max-w-3xl mx-auto px-6 lg:px-10 py-24 text-center flex flex-col items-center gap-7">
        <span className="font-link text-[10px] font-bold text-[#D62B31] tracking-[0.22em] uppercase">
          # Your Family Comes First
        </span>

        <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-white leading-tight text-pretty font-bold">
          Every Sunset Looks Better When{' '}
          <span className="text-gradient">
            Your Future Is Secure
          </span>
        </h2>

        <p className="font-body text-slate-200 text-lg leading-relaxed max-w-xl">
          Life moves fast. The moments that matter most — watching your children grow, building a home, planning for retirement — deserve a financial foundation as strong as your love for them. Let's build that together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            onClick={() => window.open('https://cal.com/maricelescobido/free-consultation', '_blank')}
            className="group font-link text-sm font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#D62B31]/30 flex items-center justify-center gap-2 tracking-wide"
          >
            Start Protecting Your Family
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>
          <button
            onClick={() => handleScroll('#services')}
            className="font-link text-sm font-semibold border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-xl transition-all duration-200 hover:bg-white/8 tracking-wide"
          >
            See Our Services
          </button>
        </div>

        <p className="font-body text-sm text-white/50 italic mt-2 max-w-sm">
          "The best time to plan for your family's future was yesterday. The second best time is today."
        </p>
      </div>
    </section>
  )
}
