import { CheckCircle2 } from 'lucide-react'

const values = [
  'Integrity and honest advice above all',
  'Transparent, no-hidden-fees approach',
  'Long-term relationships, not one-time transactions',
  'Financial education as part of every engagement',
  'Empowering clients to make confident decisions',
  'Strategies built around your actual life goals',
]

export default function About() {
  return (
    <section
      id="about"
      className="section-surface py-24 lg:py-32 overflow-hidden relative"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="relative">
            <img
              src="/about-team.webp"
              alt="The Maricel Financial Solutions team — licensed advisors serving Filipino families"
              width={560}
              height={420}
              className="rounded-2xl w-full object-cover shadow-2xl shadow-black/20"
              style={{ border: '1px solid rgba(17,17,17,0.08)' }}
            />
            <div
              className="absolute -bottom-8 -right-8 rounded-2xl p-6 shadow-xl"
              style={{ background: '#111111', border: '1px solid rgba(214,43,49,0.2)' }}
            >
              <p className="font-link text-xs text-slate-400 tracking-widest uppercase mb-1">
                Our Team
              </p>
              <p className="font-headline text-xl text-white font-bold">Licensed Advisors</p>
              <p className="font-link text-sm text-[#D62B31] mt-1">Here for you every step of the way</p>
            </div>
          </div>
          <div
            className="absolute top-10 -left-6 w-36 h-36 rounded-full pointer-events-none"
            aria-hidden="true"
            style={{
              background: 'radial-gradient(circle, rgba(185,31,45,0.10) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="flex flex-col gap-8 order-1 lg:order-2">
          <div>
            <p className="font-link text-xs font-semibold text-[#B91F2D] tracking-widest uppercase mb-3">
              Our Story
            </p>
            <h2
              id="about-heading"
              className="font-headline text-4xl lg:text-5xl text-[#111111] leading-tight text-pretty mb-6 font-bold"
            >
              Relationships Over Transactions. Always.
            </h2>
            <p className="font-body text-[#6b7280] text-base leading-relaxed mb-4">
              Maricel Escobido is an AIA Philippines Unit Manager and Licensed Financial Advisor dedicated to helping Filipino families secure their future through smart insurance and financial planning. With deep expertise in protection, investment, and health coverage, she brings clarity and confidence to every financial decision.
            </p>
            <p className="font-body text-[#6b7280] text-base leading-relaxed mb-6">
              Her mission is simple — to make quality financial guidance accessible to every family, not just the wealthy. Whether you&apos;re just starting out or planning for retirement, Maricel builds strategies around your real goals, your real life.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Protection', 'Investment', 'Health Coverage', 'AIA Philippines', 'Licensed Advisor'].map((tag) => (
                <span
                  key={tag}
                  className="font-link text-[11px] font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full"
                  style={{ background: 'rgba(214,43,49,0.08)', color: '#B91F2D', border: '1px solid rgba(214,43,49,0.18)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <ul className="grid sm:grid-cols-2 gap-3" aria-label="Our core values">
            {values.map((value) => (
              <li key={value} className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-[#D62B31] flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-sm text-[#2D2D2D] leading-relaxed">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Chevron divider → WhyUs (dark) */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full block"
          style={{ height: '80px' }}
        >
          <path d="M0,0 L720,80 L1440,0 L1440,80 L0,80 Z" fill="#111111" />
        </svg>
      </div>
    </section>
  )
}
