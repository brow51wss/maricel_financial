'use client'

import { useState, useEffect } from 'react'
import { Menu, X, TrendingUp } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNavClick = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#1e293b]/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-18 py-4">
        <a
          href="#"
          className="flex items-center gap-2.5 group"
          aria-label="Maricel Financial Solutions Home"
        >
          <div className="w-9 h-9 rounded-lg bg-[#3b82f6] flex items-center justify-center shadow-lg shadow-[#3b82f6]/30 group-hover:bg-[#60a5fa] transition-colors duration-200">
            <TrendingUp className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-headline text-white text-base font-normal tracking-tight">Maricel</span>
            <span className="font-link text-[#60a5fa] text-[10px] font-medium tracking-widest uppercase">
              Financial Solutions
            </span>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="font-link text-sm font-medium text-slate-300 hover:text-[#60a5fa] transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() => handleNavClick('#contact')}
            className="font-link text-sm font-semibold bg-[#3b82f6] hover:bg-[#60a5fa] text-white px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#3b82f6]/30 tracking-wide"
          >
            Book Now
          </button>
        </div>

        <button
          className="lg:hidden text-white p-2 rounded-md hover:bg-white/10 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-[#1e293b] border-t border-white/10 px-6 pb-6 pt-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-link text-sm font-medium text-slate-300 hover:text-[#60a5fa] transition-colors text-left tracking-wide"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="font-link text-sm font-semibold bg-[#3b82f6] hover:bg-[#60a5fa] text-white px-5 py-3 rounded-lg transition-all duration-200 mt-2 tracking-wide"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  )
}
