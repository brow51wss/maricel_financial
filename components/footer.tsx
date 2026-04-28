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

            {/* Social links */}
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://www.facebook.com/profile.php?id=100063877670048"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Maricel on Facebook"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-[#D62B31]/20"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}
              >
                <svg className="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </a>
              <a
                href="https://www.messenger.com/t/100063877670048"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Maricel on Messenger"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-[#D62B31]/20"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}
              >
                <svg className="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.936 1.47 5.551 3.773 7.258V22l3.451-1.895C10.06 20.352 11.014 20.5 12 20.5c5.523 0 10-4.145 10-9.257C22 6.145 17.523 2 12 2zm1.024 12.458-2.547-2.718-4.97 2.718 5.469-5.81 2.607 2.718 4.91-2.718-5.469 5.81z"/>
                </svg>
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
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
            <p className="font-body text-xs text-slate-500 text-center sm:text-left">
              &copy; {year} Maricel Financial Solutions. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="/privacy-policy" className="font-link text-xs text-slate-500 hover:text-[#D62B31] transition-colors duration-200">Privacy Policy</a>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <a href="/terms" className="font-link text-xs text-slate-500 hover:text-[#D62B31] transition-colors duration-200">Terms &amp; Conditions</a>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <a href="/cookies" className="font-link text-xs text-slate-500 hover:text-[#D62B31] transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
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
