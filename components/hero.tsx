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
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #1e3a5f 100%)' }}
      aria-label="Hero"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 80% 40%, rgba(59,130,246,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/4 -left-16 w-64 h-64 rounded-full pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, rgba(96,165,250,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: `${300 + i * 180}px`,
              height: `${300 + i * 180}px`,
              right: `-${60 + i * 40}px`,
              top: `50%`,
              transform: 'translateY(-50%)',
              borderColor: `rgba(59,130,246,${0.06 - i * 0.015})`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20 lg:pt-36 lg:pb-28 grid lg:grid-cols-2 gap-16 items-center w-full">
        <div className="flex flex-col gap-8">
          <div className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full border border-[#60a5fa]/30 bg-[#3b82f6]/10">
            <span className="w-2 h-2 rounded-full bg-[#60a5fa] animate-pulse" />
            <span className="font-link text-xs font-medium text-[#60a5fa] tracking-widest uppercase">
              Financial Planning Specialist
            </span>
          </div>

          <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl text-white leading-tight text-pretty">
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
              className="group font-link text-sm font-semibold bg-[#3b82f6] hover:bg-[#60a5fa] text-white px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-[#3b82f6]/30 flex items-center justify-center gap-2 tracking-wide"
            >
              Book a Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
            <button
              onClick={() => handleScroll('#services')}
              className="font-link text-sm font-semibold border border-white/20 hover:border-[#60a5fa]/60 text-white px-8 py-4 rounded-xl transition-all duration-200 hover:bg-white/5 tracking-wide"
            >
              Explore Services
            </button>
          </div>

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

        <div className="hidden lg:flex justify-end items-center relative">
          <div className="relative w-full max-w-md">
            <img
              src="https://placehold.co/520x620/1e293b/60a5fa?text=[Your+Image+Goes+Here]"
              alt="Financial advisor helping a family plan their future"
              width={520}
              height={620}
              className="rounded-2xl object-cover w-full shadow-2xl shadow-black/40 relative z-10"
              style={{ border: '1px solid rgba(96,165,250,0.2)' }}
            />
            <div
              className="absolute -bottom-6 -left-6 z-20 glass-card rounded-2xl p-5 shadow-xl"
              style={{ background: 'rgba(30,41,59,0.9)', border: '1px solid rgba(96,165,250,0.2)' }}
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
              className="absolute -top-4 -right-4 z-20 rounded-xl p-4 shadow-xl"
              style={{ background: 'rgba(30,41,59,0.92)', border: '1px solid rgba(96,165,250,0.2)' }}
            >
              <p className="font-link text-xs text-slate-400 tracking-wide mb-1">Clients Protected</p>
              <p className="font-headline text-2xl text-white">500+</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none" aria-hidden="true" style={{ background: 'linear-gradient(to top, #f8fafc, transparent)' }} />
    </section>
  )
}
