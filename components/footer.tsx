import { TrendingUp, Phone, Mail } from 'lucide-react'

const services = [
  'Life Insurance',
  'Health Insurance',
  'Investment Guidance',
  'Retirement Planning',
  'Education Funds',
  'Financial Planning',
]

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="pt-20 pb-8"
      style={{ background: '#0f172a' }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-white/8">
          <div className="flex flex-col gap-5 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#3b82f6] flex items-center justify-center shadow-lg shadow-[#3b82f6]/30">
                <TrendingUp className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-headline text-white text-base">Maricel</span>
                <span className="font-link text-[#60a5fa] text-[10px] font-medium tracking-widest uppercase">
                  Financial Solutions
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-slate-400 leading-relaxed max-w-xs">
              Helping individuals and families in the Philippines build, protect, and grow their wealth through personalized financial planning.
            </p>
            <div className="flex flex-col gap-3 mt-1">
              <a
                href="tel:+18083846083"
                className="flex items-center gap-2.5 font-link text-sm text-slate-400 hover:text-[#60a5fa] transition-colors duration-200"
                aria-label="Call us at +1 808 384 6083"
              >
                <Phone className="w-4 h-4 text-[#3b82f6]" aria-hidden="true" />
                +1 (808) 384-6083
              </a>
              <a
                href="mailto:brow5187+maricelfinancial@gmail.com"
                className="flex items-center gap-2.5 font-link text-sm text-slate-400 hover:text-[#60a5fa] transition-colors duration-200 break-all"
                aria-label="Email us"
              >
                <Mail className="w-4 h-4 text-[#3b82f6] flex-shrink-0" aria-hidden="true" />
                brow5187+maricelfinancial@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-link text-xs font-semibold text-white tracking-widest uppercase mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="font-body text-sm text-slate-400 hover:text-[#60a5fa] transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-link text-xs font-semibold text-white tracking-widest uppercase mb-5">
              Our Services
            </h3>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="font-body text-sm text-slate-400 hover:text-[#60a5fa] transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-link text-xs font-semibold text-white tracking-widest uppercase mb-5">
              Book a Consultation
            </h3>
            <p className="font-body text-sm text-slate-400 leading-relaxed mb-5">
              Take the first step toward financial security. Our first consultation is completely free.
            </p>
            <a
              href="#contact"
              className="inline-flex font-link text-sm font-semibold bg-[#3b82f6] hover:bg-[#60a5fa] text-white px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#3b82f6]/25 tracking-wide"
            >
              Book Now
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="font-body text-xs text-slate-500 text-center sm:text-left">
            &copy; {year} Maricel Financial Solutions. All rights reserved.
          </p>
          <p className="font-body text-xs text-slate-600">
            Designed &amp; developed by{' '}
            <a
              href="https://varakit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#60a5fa] transition-colors duration-200"
            >
              varakit.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
