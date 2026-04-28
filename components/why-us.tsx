import { CalendarDays, FileText, TrendingUp, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: CalendarDays,
    tag: 'Discovery',
    title: 'Schedule Your Free Consultation',
    description:
      'We start by listening. In your first meeting we understand your income, goals, family situation, and what financial security means to you — no obligations, no pressure.',
  },
  {
    number: '02',
    icon: FileText,
    tag: 'Strategy',
    title: 'Receive Your Personalized Financial Plan',
    description:
      'We analyze your needs and build a clear, actionable roadmap — covering insurance, investments, retirement, and education funds — tailored precisely to your life.',
  },
  {
    number: '03',
    icon: TrendingUp,
    tag: 'Growth',
    title: 'Grow & Evolve With Confidence',
    description:
      'Life changes — your plan should too. We monitor your portfolio, adjust strategies as milestones happen, and stay by your side as a long-term financial partner.',
  },
]

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #111111 0%, #2D2D2D 100%)' }}
      aria-labelledby="why-us-heading"
    >
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(rgba(185,31,45,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-20">
          <div>
            <p className="font-link text-xs font-semibold text-[#D62B31] tracking-widest uppercase mb-3">
              How Maricel Works
            </p>
            <h2
              id="why-us-heading"
              className="font-headline text-4xl lg:text-5xl text-white leading-tight text-pretty font-bold"
            >
              Your Path to Financial Security
            </h2>
          </div>
          <a
            href="https://cal.com/maricelescobido/free-consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-link text-sm font-semibold text-white border border-white/20 hover:border-[#D62B31]/50 hover:bg-white/5 px-6 py-3.5 rounded-xl transition-all duration-200 w-fit"
          >
            Schedule an Appointment
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </a>
        </div>

        {/* Steps grid */}
        <div className="grid lg:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden">
          {steps.map(({ number, icon: Icon, tag, title, description }) => (
            <div
              key={number}
              className="group relative flex flex-col gap-6 p-8 lg:p-10 bg-[#111111] hover:bg-[#1a1a1a] transition-colors duration-300"
            >
              {/* Giant ghost number */}
              <span
                className="absolute bottom-4 right-6 font-headline text-[8rem] leading-none text-white/[0.04] group-hover:text-white/[0.07] transition-colors duration-300 select-none pointer-events-none font-bold"
                aria-hidden="true"
              >
                {number}
              </span>

              {/* Step number + tag */}
              <div className="flex items-center justify-between">
                <span className="font-link text-sm font-bold text-[#D62B31] tracking-widest">
                  {number}
                </span>
                <span className="font-link text-[10px] font-semibold text-[#D62B31]/60 tracking-widest uppercase border border-[#D62B31]/20 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#D62B31]/10 border border-[#D62B31]/20 flex items-center justify-center group-hover:bg-[#D62B31] group-hover:border-transparent transition-all duration-300">
                <Icon
                  className="w-6 h-6 text-[#D62B31] group-hover:text-white transition-colors duration-300"
                  aria-hidden="true"
                />
              </div>

              {/* Text */}
              <div>
                <h3 className="font-headline text-xl text-white mb-3 leading-snug font-bold">{title}</h3>
                <p className="font-body text-sm text-slate-400 leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
