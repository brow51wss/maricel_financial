'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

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
  const [activeSection, setActiveSection] = useState('')
  const [showNavLogo, setShowNavLogo] = useState(false)
  const [showMobileCta, setShowMobileCta] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Show nav logo only after the hero logo scrolls out of view
  useEffect(() => {
    const heroLogo = document.getElementById('hero-logo')
    if (!heroLogo) return
    const obs = new IntersectionObserver(
      ([entry]) => setShowNavLogo(!entry.isIntersecting),
      { threshold: 0 }
    )
    obs.observe(heroLogo)
    return () => obs.disconnect()
  }, [])

  // Show mobile CTA only after the entire hero section scrolls past
  useEffect(() => {
    const hero = document.getElementById('hero-section')
    if (!hero) return
    const obs = new IntersectionObserver(
      ([entry]) => setShowMobileCta(!entry.isIntersecting),
      { threshold: 0 }
    )
    obs.observe(hero)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const observers: IntersectionObserver[] = []

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handleNavClick = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#111111]/95 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-18 py-4">
        <a
          href="#"
          aria-label="Maricel Financial Solutions Home"
        >
          <img
            src="/logo.png"
            alt="FA Maricel Escobido — Unit Manager, AIA Philippines"
            className={`w-auto object-contain transition-all duration-500 ${scrolled ? 'h-9' : 'h-14'} ${showNavLogo ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
          />
        </a>

        {/* Mobile / tablet centre CTA — hidden on desktop, appears after hero scrolls past */}
        <a
          href="https://cal.com/maricelescobido/free-consultation"
          target="_blank"
          rel="noopener noreferrer"
          className={`lg:hidden font-link text-xs font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white px-4 py-2 rounded-lg transition-all duration-500 tracking-wide ${
            showMobileCta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'
          }`}
        >
          Free Consultation
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`relative font-link text-sm font-medium transition-colors duration-200 tracking-wide group ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-[#D62B31] rounded-full transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://cal.com/maricelescobido/free-consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="font-link text-sm font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#D62B31]/30 tracking-wide"
          >
            Book Now
          </a>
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
        <div className="lg:hidden bg-[#111111] border-t border-white/10 px-6 pb-6 pt-4 flex flex-col gap-4">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`font-link text-sm font-medium transition-colors text-left tracking-wide flex items-center gap-2 ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D62B31] flex-shrink-0" aria-hidden="true" />
                )}
                {link.label}
              </button>
            )
          })}
          <a
            href="https://cal.com/maricelescobido/free-consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="font-link text-sm font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white px-5 py-3 rounded-lg transition-all duration-200 mt-2 tracking-wide text-center"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  )
}
