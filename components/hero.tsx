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

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(17,17,17,0.97) 0%, rgba(17,17,17,0.88) 45%, rgba(17,17,17,0.60) 75%, rgba(17,17,17,0.35) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(rgba(185,31,45,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Red glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 85% 30%, rgba(214,43,49,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-44 lg:pb-52 w-full">
        <div className="max-w-2xl flex flex-col gap-8">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 w-fit">
            <span className="font-link text-[10px] font-bold text-slate-300 tracking-[0.2em] uppercase">
              <span className="text-[#D62B31]">#</span> Financial Planning Specialist
            </span>
            <span className="h-px w-10 bg-[#D62B31]/40" aria-hidden="true" />
          </div>

          <h1 className="font-headline text-5xl sm:text-6xl lg:text-7xl text-white leading-tight text-pretty font-bold">
            Build the Future{' '}
            <span style={{
              background: 'linear-gradient(90deg, #B91F2D 0%, #D62B31 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Your Family</span>{' '}
            Deserves
          </h1>

          <p className="font-body text-slate-300 text-lg leading-relaxed max-w-lg">
            Personalized financial strategies designed for young professionals, entrepreneurs, and growing families — guiding you toward lasting security, smart investments, and true wealth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleScroll('#contact')}
              className="group font-link text-sm font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#D62B31]/30 flex items-center justify-center gap-2 tracking-wide"
            >
              Book a Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
            <button
              onClick={() => handleScroll('#services')}
              className="font-link text-sm font-semibold border border-white/20 hover:border-[#D62B31]/50 text-white px-8 py-4 rounded-xl transition-all duration-200 hover:bg-white/5 tracking-wide"
            >
              Explore Services
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col sm:flex-row gap-6 pt-2">
            {trustBadges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#D62B31]/15 border border-[#D62B31]/25 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#D62B31]" aria-hidden="true" />
                </div>
                <span className="font-link text-sm text-slate-400 tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Maricel portrait — black bg blends via mix-blend-mode */}
      <img
        src="/maricel-portrait.webp"
        alt="Maricel Sarmiento, Founder of Maricel Financial Solutions"
        className="absolute bottom-0 right-0 lg:right-8 hidden lg:block z-10 pointer-events-none select-none"
        style={{
          height: '88%',
          width: 'auto',
          objectFit: 'contain',
          objectPosition: 'bottom',
        }}
        aria-hidden="true"
      />

      {/* Floating stat cards — repositioned to sit above portrait, left of her */}
      <div className="absolute bottom-28 right-[320px] xl:right-[380px] hidden lg:flex flex-col gap-3 z-20">
        <div
          className="rounded-2xl p-5 shadow-2xl"
          style={{
            background: 'rgba(17,17,17,0.90)',
            border: '1px solid rgba(214,43,49,0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D62B31] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <p className="font-link text-xs text-slate-400 tracking-wide">Portfolio Growth</p>
              <p className="font-headline text-xl text-white font-bold">+24.8%</p>
            </div>
          </div>
        </div>
        <div
          className="rounded-xl p-4 shadow-2xl flex flex-col justify-center"
          style={{
            background: 'rgba(17,17,17,0.90)',
            border: '1px solid rgba(214,43,49,0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <p className="font-link text-xs text-slate-400 tracking-wide mb-1">Clients Protected</p>
          <p className="font-headline text-2xl text-white font-bold">500+</p>
        </div>
      </div>

    </section>
  )
}
