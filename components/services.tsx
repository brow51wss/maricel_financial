import {
  HeartPulse,
  BarChart3,
  Landmark,
  GraduationCap,
  ShieldCheck,
  CalendarCheck,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: ShieldCheck,
    title: 'Life Insurance Solutions',
    description:
      "Comprehensive life insurance plans tailored to protect your family financially from life's unexpected events, ensuring their future remains secure.",
    highlight: 'Most Popular',
  },
  {
    icon: HeartPulse,
    title: 'Health Insurance',
    description:
      'Flexible health coverage options designed to handle medical costs without draining your savings, giving you peace of mind every day.',
    highlight: null,
  },
  {
    icon: BarChart3,
    title: 'Investment Guidance',
    description:
      'Data-driven investment strategies built around your risk tolerance and growth objectives, helping your money work harder for your goals.',
    highlight: null,
  },
  {
    icon: CalendarCheck,
    title: 'Retirement Planning',
    description:
      'Start building your retirement fund today with structured plans that ensure you enjoy financial freedom in your golden years.',
    highlight: null,
  },
  {
    icon: GraduationCap,
    title: 'Education Funds',
    description:
      "Secure your children's academic future through dedicated education savings plans that grow consistently over time.",
    highlight: null,
  },
  {
    icon: Landmark,
    title: 'Personalized Financial Planning',
    description:
      'Holistic financial roadmaps built specifically for your income, goals, and life stage — because no two financial journeys are the same.',
    highlight: 'Signature Service',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-[#E9E9E9] py-24 lg:py-32" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="font-link text-xs font-semibold text-[#B91F2D] tracking-widest uppercase mb-3">
              What We Offer
            </p>
            <h2
              id="services-heading"
              className="font-headline text-4xl lg:text-5xl text-[#111111] leading-tight text-pretty font-bold"
            >
              Financial Solutions Built Around Your Life
            </h2>
          </div>
          <p className="font-body text-[#6b7280] text-base leading-relaxed max-w-sm lg:text-right">
            Every service is personalized — not packaged. We listen first, then build a strategy that fits your reality.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description, highlight }, index) => (
            <article
              key={title}
              className="group relative bg-white rounded-2xl p-8 border border-[#E9E9E9] hover:border-transparent hover:shadow-2xl hover:shadow-[#D62B31]/10 transition-all duration-300 cursor-default overflow-hidden"
            >
              {/* Top accent bar — slides in on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#B91F2D] to-[#D62B31] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl"
                aria-hidden="true"
              />

              {/* Ghost background number */}
              <span
                className="absolute bottom-5 right-5 font-headline text-7xl font-bold text-[#E9E9E9] group-hover:text-[#D62B31]/10 transition-colors duration-300 leading-none select-none pointer-events-none"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              {highlight && (
                <span className="absolute top-5 right-5 font-link text-[10px] font-semibold text-[#D62B31] bg-[#D62B31]/10 px-2.5 py-1 rounded-full tracking-widest uppercase z-10">
                  {highlight}
                </span>
              )}

              <div className="w-12 h-12 rounded-xl bg-[#fff0f0] group-hover:bg-[#D62B31] flex items-center justify-center mb-6 transition-colors duration-300 border border-[#fde8e8] group-hover:border-transparent relative z-10">
                <Icon
                  className="w-6 h-6 text-[#D62B31] group-hover:text-white transition-colors duration-300"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-headline text-xl text-[#111111] mb-3 leading-snug relative z-10 font-bold">{title}</h3>
              <p className="font-body text-[#6b7280] text-sm leading-relaxed relative z-10">{description}</p>
              {/* 
              <div className="mt-6 flex items-center gap-2.5 font-link text-sm font-semibold text-[#D62B31] group-hover:text-[#111111] transition-colors duration-200 relative z-10">
                <span>Learn More</span>
                <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center group-hover:bg-[#111111] group-hover:border-[#111111] group-hover:text-white transition-all duration-200">
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </div>
              */}
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center mt-14">
          <a
            href="https://cal.com/maricelescobido/free-consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-link text-sm font-semibold text-[#111111] hover:text-[#D62B31] transition-colors duration-200"
          >
            <span className="border-b-2 border-[#D62B31] pb-0.5">Get a Personalized Services Plan</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
