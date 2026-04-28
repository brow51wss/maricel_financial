'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6"
    >
      <div
        className="max-w-4xl mx-auto rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-2xl"
        style={{
          background: 'rgba(17,17,17,0.97)',
          border: '1px solid rgba(214,43,49,0.25)',
          backdropFilter: 'blur(16px)',
        }}
      >
        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="font-headline text-white text-sm font-semibold mb-1">
            We use cookies 🍪
          </p>
          <p className="font-body text-slate-400 text-xs leading-relaxed">
            We use cookies and similar technologies (Google Analytics, Microsoft Clarity) to understand how you use our site and improve your experience. No data is sold to third parties.{' '}
            <a
              href="/cookies"
              className="text-[#D62B31] hover:underline underline-offset-2"
            >
              Cookie Policy
            </a>
            {' '}·{' '}
            <a
              href="/privacy-policy"
              className="text-[#D62B31] hover:underline underline-offset-2"
            >
              Privacy Policy
            </a>
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto">
          <button
            onClick={decline}
            className="font-link text-xs font-semibold text-slate-400 hover:text-white transition-colors duration-200 tracking-wide px-4 py-2.5 rounded-lg border border-white/10 hover:border-white/25 flex-1 sm:flex-none"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="font-link text-xs font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#D62B31]/30 tracking-wide flex-1 sm:flex-none"
          >
            Accept All
          </button>
          <button
            onClick={decline}
            aria-label="Close"
            className="text-slate-500 hover:text-white transition-colors duration-200 p-1 flex-shrink-0 hidden sm:block"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
