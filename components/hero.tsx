'use client'

import { ArrowRight, ShieldCheck, TrendingUp, Users } from 'lucide-react'

const trustBadges = [
  { icon: ShieldCheck, label: 'Licensed & Trusted' },
  { icon: TrendingUp, label: 'Proven Growth Strategies' },
  { icon: Users, label: '500+ Families Served' },
]

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
    >
             {/* Full-cover video background — cross-device compatible */}
             <video
               autoPlay
               muted
               loop
               playsInline
               poster="/videos/fallback.webp"
               className="absolute inset-0 w-full h-full object-cover object-center"
               aria-hidden="true"
             >
               <source src="/videos/hero-web.webm" type="video/webm" />
               <source src="/videos/hero-web.mp4" type="video/mp4" />
             </video>

      {/* Dark gradient overlay — stronger left for readability, reveals photo on right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(15,23,42,0.50) 0%, rgba(15,23,42,0.70) 45%, rgba(15,23,42,0.20) 75%, rgba(15,23,42,0.35) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(rgba(96,165,250,0.10) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Blue glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 85% 30%, rgba(59,130,246,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Main content — left-aligned, well above the wave */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-44 lg:pb-52 w-full">
        <div className="max-w-2xl flex flex-col gap-8">

          {/* Babun-style badge */}
          <div className="inline-flex items-center gap-3 w-fit">
            <span className="font-link text-[10px] font-bold text-[#60a5fa] tracking-[0.2em] uppercase">
              <span className="text-[#f97316]">#</span> Financial Planning Specialist
            </span>
            <span className="h-px w-10 bg-[#60a5fa]/40" aria-hidden="true" />
          </div>

          <h1 className="font-headline text-5xl sm:text-6xl lg:text-7xl text-white leading-tight text-pretty">
            Build the Future{' '}
            <span className="text-gradient">Your Family</span>{' '}
            Deserves
          </h1>

          <p className="font-body text-slate-300 text-lg leading-relaxed max-w-lg">
            Personalized financial strategies designed for young professionals, entrepreneurs, and growing families — guiding you toward lasting security, smart investments, and true wealth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleScroll('#contact')}
              className="group font-link text-sm font-semibold bg-[#3b82f6] hover:bg-[#2563eb] text-white px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#3b82f6]/30 flex items-center justify-center gap-2 tracking-wide"
            >
              Book a Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
            <button
              onClick={() => handleScroll('#services')}
              className="font-link text-sm font-semibold border border-white/20 hover:border-[#60a5fa]/50 text-white px-8 py-4 rounded-xl transition-all duration-200 hover:bg-white/5 tracking-wide"
            >
              Explore Services
            </button>
          </div>

          {/* Trust badges — comfortably above the wave */}
          <div className="flex flex-col sm:flex-row gap-6 pt-2">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#3b82f6]/15 border border-[#3b82f6]/25 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#60a5fa]" aria-hidden="true" />
                </div>
                <span className="font-link text-sm text-slate-400 tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating stat cards — bottom-right, above the wave */}
      <div className="absolute bottom-28 right-6 lg:right-10 hidden lg:flex gap-4 z-20">
        <div
          className="rounded-2xl p-5 shadow-2xl"
          style={{
            background: 'rgba(15,23,42,0.90)',
            border: '1px solid rgba(96,165,250,0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3b82f6] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <p className="font-link text-xs text-slate-400 tracking-wide">Portfolio Growth</p>
              <p className="font-headline text-xl text-white">+24.8%</p>
            </div>
          </div>
        </div>
        <div
          className="rounded-xl p-4 shadow-2xl flex flex-col justify-center"
          style={{
            background: 'rgba(15,23,42,0.90)',
            border: '1px solid rgba(96,165,250,0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <p className="font-link text-xs text-slate-400 tracking-wide mb-1">Clients Protected</p>
          <p className="font-headline text-2xl text-white">500+</p>
        </div>
      </div>

    </section>
  )
}
