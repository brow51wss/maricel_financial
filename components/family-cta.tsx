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

      {/* Warm dark gradient overlay — lets the sunset colors breathe */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,10,20,0.55) 0%, rgba(10,10,20,0.72) 60%, rgba(10,10,20,0.88) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative max-w-3xl mx-auto px-6 lg:px-10 py-24 text-center flex flex-col items-center gap-7">
        <span className="font-link text-[10px] font-bold text-[#fbbf24] tracking-[0.22em] uppercase">
          # Your Family Comes First
        </span>

        <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-white leading-tight text-pretty">
          Every Sunset Looks Better When{' '}
          <span style={{
            background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Your Future Is Secure
          </span>
        </h2>

        <p className="font-body text-slate-200 text-lg leading-relaxed max-w-xl">
          Life moves fast. The moments that matter most — watching your children grow, building a home, planning for retirement — deserve a financial foundation as strong as your love for them. Let's build that together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            onClick={() => handleScroll('#contact')}
            className="group font-link text-sm font-semibold bg-[#f97316] hover:bg-[#ea6c0a] text-white px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#f97316]/30 flex items-center justify-center gap-2 tracking-wide"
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

        {/* Subtle quote */}
        <p className="font-body text-sm text-white/50 italic mt-2 max-w-sm">
          "The best time to plan for your family's future was yesterday. The second best time is today."
        </p>
      </div>
    </section>
  )
}
