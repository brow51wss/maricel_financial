'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Who are your services designed for?',
    a: 'Our services are designed for young professionals, entrepreneurs, and growing families in the Philippines (ages 25–45) who earn consistently but want structured guidance to build wealth, protect their families, and secure their futures.',
  },
  {
    q: 'Is the initial consultation free?',
    a: 'Yes. Your first consultation is completely free. We use this session to understand your current financial situation, your goals, and what concerns matter most to you — with zero pressure and no commitment required.',
  },
  {
    q: 'What types of insurance do you offer?',
    a: 'We offer personalized life insurance and health insurance solutions. Rather than selling you a generic package, we assess your specific needs and recommend coverage that aligns with your family structure, income, and long-term goals.',
  },
  {
    q: 'Can you help me if I am working overseas (OFW)?',
    a: 'Absolutely. We have extensive experience serving OFWs remotely. We handle everything digitally and keep you fully informed at every step, ensuring your financial plans back home are managed properly regardless of where you are.',
  },
  {
    q: 'How do you charge for your services?',
    a: 'We operate with full transparency. Depending on the service, fees may be commission-based (for insurance products) or advisory fees for financial planning. We explain every cost clearly upfront before any commitment is made.',
  },
  {
    q: 'How long does it take to build a financial plan?',
    a: 'After your initial consultation, we typically deliver a comprehensive financial roadmap within 5–10 business days. For simpler needs like a single insurance review, we can often provide recommendations within 48 hours.',
  },
  {
    q: 'Will my financial plan change over time?',
    a: 'Yes, and it should. Life changes — new children, career shifts, market conditions — and your financial plan must adapt accordingly. We conduct regular reviews and proactively suggest adjustments to keep your strategy aligned with your reality.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section
      id="faq"
      className="py-24 lg:py-32"
      style={{ background: 'linear-gradient(180deg, #f1f5f9 0%, #f8fafc 100%)' }}
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="font-link text-xs font-semibold text-[#3b82f6] tracking-widest uppercase mb-3">
            Questions & Answers
          </p>
          <h2
            id="faq-heading"
            className="font-headline text-4xl lg:text-5xl text-[#1e293b] leading-tight text-balance"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <dl className="flex flex-col gap-3">
          {faqs.map(({ q, a }, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
            >
              <dt>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left group"
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="font-link text-sm font-semibold text-[#1e293b] leading-snug group-hover:text-[#3b82f6] transition-colors duration-200">
                    {q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#3b82f6] flex-shrink-0 transition-transform duration-300 ${
                      open === i ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </dt>
              <dd
                id={`faq-answer-${i}`}
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="font-body text-sm text-slate-500 leading-relaxed px-7 pb-5">{a}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
