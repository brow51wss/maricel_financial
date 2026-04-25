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
              src="https://images.unsplash.com/photo-1648577736128-2dea491616ea?w=1120&h=1320&q=80&auto=format&fit=crop"
              alt="Marlon Sarmiento, financial advisor at Maricel Financial Solutions"
              width={560}
              height={660}
              className="rounded-2xl w-full object-cover shadow-2xl shadow-[#1e293b]/20"
              style={{ border: '1px solid rgba(30,41,59,0.08)' }}
            />
            <div
              className="absolute -bottom-8 -right-8 rounded-2xl p-6 shadow-xl"
              style={{ background: '#1e293b', border: '1px solid rgba(96,165,250,0.2)' }}
            >
              <p className="font-link text-xs text-slate-400 tracking-widest uppercase mb-1">
                Led By
              </p>
              <p className="font-headline text-xl text-white">Marlon Sarmiento</p>
              <p className="font-link text-sm text-[#60a5fa] mt-1">Founder & Financial Advisor</p>
            </div>
          </div>
          <div
            className="absolute top-10 -left-6 w-36 h-36 rounded-full pointer-events-none"
            aria-hidden="true"
            style={{
              background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="flex flex-col gap-8 order-1 lg:order-2">
          <div>
            <p className="font-link text-xs font-semibold text-[#3b82f6] tracking-widest uppercase mb-3">
              Our Story
            </p>
            <h2
              id="about-heading"
              className="font-headline text-4xl lg:text-5xl text-[#1e293b] leading-tight text-pretty mb-6"
            >
              Relationships Over Transactions. Always.
            </h2>
            <p className="font-body text-slate-500 text-base leading-relaxed mb-4">
              Maricel Financial Solutions was founded with one belief: every family deserves access to the same quality of financial guidance as the wealthy. We serve young professionals, entrepreneurs, and growing families who earn consistently but need structured planning to build real, lasting security.
            </p>
            <p className="font-body text-slate-500 text-base leading-relaxed">
              Our mission is simple — to help you build, protect, and grow your wealth through honest advice, personalized strategies, and unwavering support at every stage of your life&apos;s journey.
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 gap-3" aria-label="Our core values">
            {values.map((value) => (
              <li key={value} className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-[#3b82f6] flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-sm text-slate-600 leading-relaxed">{value}</span>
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
          <path d="M0,0 L720,80 L1440,0 L1440,80 L0,80 Z" fill="#0f172a" />
        </svg>
      </div>
    </section>
  )
}
