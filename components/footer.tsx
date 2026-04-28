import { Phone, Mail, MapPin } from 'lucide-react'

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
      style={{ background: '#111111' }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-x-6 gap-y-10 pb-16 border-b border-white/8">
          <div className="flex flex-col gap-5">
            <img
              src="/logo.png"
              alt="FA Maricel Escobido — Unit Manager, AIA Philippines"
              className="h-24 w-auto object-contain object-left"
            />
            <p className="font-body text-sm text-slate-400 leading-relaxed max-w-xs">
              Helping Filipino families secure their future through smart insurance and financial planning. AIA Philippines Unit Manager | Licensed Financial Advisor.
            </p>
            <div className="flex flex-col gap-3 mt-1">
              <a
                href="tel:+639088740218"
                className="flex items-center gap-2.5 font-link text-sm text-slate-400 hover:text-[#D62B31] transition-colors duration-200"
                aria-label="Call Maricel at 0908 874 0218"
              >
                <Phone className="w-4 h-4 text-[#D62B31]" aria-hidden="true" />
                0908 874 0218
              </a>
              <a
                href="mailto:maricel-l.escobido@aia.com.ph"
                className="flex items-center gap-2.5 font-link text-sm text-slate-400 hover:text-[#D62B31] transition-colors duration-200 break-all"
                aria-label="Email Maricel"
              >
                <Mail className="w-4 h-4 text-[#D62B31] flex-shrink-0" aria-hidden="true" />
                maricel-l.escobido@aia.com.ph
              </a>
              <a
                href="https://maps.app.goo.gl/KSrhCxwuvMFbE7518"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-link text-sm text-slate-400 hover:text-[#D62B31] transition-colors duration-200"
                aria-label="View on Google Maps"
              >
                <MapPin className="w-4 h-4 text-[#D62B31] flex-shrink-0" aria-hidden="true" />
                Heritage Homes, Marilao, Philippines 3019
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
                    className="font-body text-sm text-slate-400 hover:text-[#D62B31] transition-colors duration-200"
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
                    className="font-body text-sm text-slate-400 hover:text-[#D62B31] transition-colors duration-200"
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
              href="https://cal.com/maricelescobido/free-consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex font-link text-sm font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#D62B31]/25 tracking-wide"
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
              href="https://www.dumlaoandco.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#D62B31] transition-colors duration-200"
            >
              Dumlao &amp; Co Productions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
