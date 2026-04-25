import { Handshake, LineChart, BookOpen, Target, Clock, Lock } from 'lucide-react'

const reasons = [
  {
    icon: Handshake,
    title: 'Client-First Philosophy',
    description:
      'We put your goals before any product recommendation. Our advice is built on what is right for you, not what earns us the most.',
  },
  {
    icon: Target,
    title: 'Tailored Strategies',
    description:
      'No cookie-cutter plans. Every financial roadmap we build is unique to your income, family structure, and long-term vision.',
  },
  {
    icon: BookOpen,
    title: 'Financial Education',
    description:
      'We believe informed clients make better decisions. We educate you throughout the process so you stay in control of your future.',
  },
  {
    icon: LineChart,
    title: 'Results-Oriented Guidance',
    description:
      'We track your progress and adapt strategies as your life changes — proactive guidance, not reactive patching.',
  },
  {
    icon: Clock,
    title: 'Long-Term Partnership',
    description:
      'Our relationship does not end after signing. We are with you through life milestones, market changes, and family growth.',
  },
  {
    icon: Lock,
    title: 'Trusted & Transparent',
    description:
      'Full transparency on fees, timelines, and expectations. You will never be surprised by hidden costs or unclear terms.',
  },
]

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-24 lg:py-32"
      style={{ background: 'linear-gradient(180deg, #f1f5f9 0%, #f8fafc 100%)' }}
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-link text-xs font-semibold text-[#3b82f6] tracking-widest uppercase mb-3">
            Why Choose Us
          </p>
          <h2
            id="why-us-heading"
            className="font-headline text-4xl lg:text-5xl text-[#1e293b] leading-tight text-balance"
          >
            The Maricel Difference
          </h2>
          <p className="font-body text-slate-500 text-base leading-relaxed mt-4">
            We are not just advisors — we are partners in your financial journey. Here is what sets us apart.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex flex-col gap-4 bg-white rounded-2xl p-7 border border-slate-100 hover:border-[#3b82f6]/25 hover:shadow-lg hover:shadow-[#3b82f6]/6 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#eff6ff] border border-[#dbeafe] flex items-center justify-center group-hover:bg-[#3b82f6] group-hover:border-transparent transition-colors duration-300">
                  <Icon
                    className="w-5 h-5 text-[#3b82f6] group-hover:text-white transition-colors duration-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-headline text-lg text-[#1e293b] leading-snug">{title}</h3>
              </div>
              <p className="font-body text-sm text-slate-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
