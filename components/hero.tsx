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
      id="hero-section"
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
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-5 pb-44 lg:pb-52 w-full">
        <div className="max-w-2xl flex flex-col gap-8">

          {/* Hero logo — observed by navbar to show/hide its own logo */}
          <img
            id="hero-logo"
            src="/logo.png"
            alt="Maricel Escobido — AIA Philippines"
            className="h-20 sm:h-28 lg:h-32 w-auto object-contain object-left"
            aria-hidden="true"
          />

          {/* Badge */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 w-fit">
            <span className="font-link text-[10px] font-bold text-slate-300 tracking-[0.2em] uppercase">
              AIA Philippines
            </span>
            <span className="h-px w-6 bg-[#D62B31]/40" aria-hidden="true" />
            <span className="font-link text-[10px] font-bold text-slate-300 tracking-[0.2em] uppercase">
              Unit Manager
            </span>
            <span className="h-px w-6 bg-[#D62B31]/40" aria-hidden="true" />
            <span className="font-link text-[10px] font-bold text-slate-300 tracking-[0.2em] uppercase">
              Licensed Financial Advisor
            </span>
          </div>

          <h1 className="font-headline text-4xl sm:text-6xl lg:text-7xl text-white leading-tight text-pretty font-bold">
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
            Helping Filipino families secure their future through smart insurance and financial planning — protection, investment, and health coverage tailored to every stage of life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => window.open('https://cal.com/maricelescobido/free-consultation', '_blank')}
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

          {/* Trust badges — first two on row 1, third on row 2 */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-2 w-fit">
            {trustBadges.map(({ icon: Icon, label }, i) => (
              <div key={label} className={`flex items-center gap-2.5${i === 2 ? ' col-span-2' : ''}`}>
                <div className="w-8 h-8 rounded-lg bg-[#D62B31]/15 border border-[#D62B31]/25 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#D62B31]" aria-hidden="true" />
                </div>
                <span className="font-link text-sm text-slate-400 tracking-wide">{label}</span>
              </div>
            ))}
          </div>

          {/* Mobile / tablet advisor card — desktop shows full portrait instead */}
          <div className="lg:hidden relative mt-16 sm:mt-20">
            {/* Glass card — left-padded to leave room for the portrait */}
            <div
              className="rounded-2xl pl-32 sm:pl-40 pr-5 py-5"
              style={{
                background: 'rgba(17,17,17,0.72)',
                border: '1px solid rgba(214,43,49,0.22)',
                backdropFilter: 'blur(14px)',
              }}
            >
              <p className="font-headline text-white font-bold text-base leading-tight">
                Maricel Escobido
              </p>
              <p className="font-link text-[#D62B31] text-[10px] font-bold tracking-[0.18em] uppercase mt-1">
                AIA Philippines · Unit Manager
              </p>
              <span className="mt-2 block h-px w-8 bg-[#D62B31]/40" aria-hidden="true" />
              <p className="font-body text-slate-400 text-xs leading-relaxed mt-2">
                Helping 500+ Filipino families build lasting wealth — one plan at a time.
              </p>
            </div>

            {/* Portrait — anchored to card bottom, overflows above */}
            <img
              src="/maricel-portrait.webp"
              alt="Maricel Escobido, Founder of Maricel Financial Solutions"
              className="absolute bottom-0 left-3 sm:left-5 pointer-events-none select-none"
              style={{
                height: '170px',
                width: 'auto',
                maxWidth: '120px',
                objectFit: 'contain',
                objectPosition: 'bottom center',
              }}
              aria-hidden="true"
            />
          </div>

        </div>
      </div>

      {/* Maricel portrait — black bg blends via mix-blend-mode */}
      <img
        src="/maricel-portrait.webp"
        alt="Maricel Escobido, Founder of Maricel Financial Solutions"
        className="absolute bottom-0 right-0 lg:right-8 hidden lg:block z-10 pointer-events-none select-none"
        style={{
          height: '88%',
          width: 'auto',
          objectFit: 'contain',
          objectPosition: 'bottom',
        }}
        aria-hidden="true"
      />

      {/* Floating stat cards — side by side */}
      <div className="absolute bottom-28 right-[280px] xl:right-[340px] hidden lg:flex flex-row gap-3 z-20">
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
