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
      style={{ background: 'linear-gradient(180deg, #E9E9E9 0%, #ffffff 100%)' }}
      aria-labelledby="faq-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_420px] gap-16 lg:gap-24 items-start">

          {/* Left — accordion */}
          <div>
            <div className="mb-12">
              <p className="font-link text-xs font-semibold text-[#B91F2D] tracking-widest uppercase mb-3">
                Questions & Answers
              </p>
              <h2
                id="faq-heading"
                className="font-headline text-4xl lg:text-5xl text-[#111111] leading-tight text-balance font-bold"
              >
                Frequently Asked Questions
              </h2>
            </div>

            <dl className="flex flex-col gap-3">
              {faqs.map(({ q, a }, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-[#E9E9E9] overflow-hidden"
                >
                  <dt>
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left group"
                      aria-expanded={open === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="font-link text-sm font-semibold text-[#111111] leading-snug group-hover:text-[#D62B31] transition-colors duration-200">
                        {q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#D62B31] flex-shrink-0 transition-transform duration-300 ${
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
                    <p className="font-body text-sm text-[#6b7280] leading-relaxed px-7 pb-5">{a}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right — sticky image panel */}
          <div className="hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#E9E9E9]">
                <img
                  src="/faq-family.webp"
                  alt="Filipino family smiling together — protected by Maricel Financial Solutions"
                  width={420}
                  height={500}
                  className="w-full object-cover"
                />
                {/* Overlay caption */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{
                    background: 'linear-gradient(to top, rgba(17,17,17,0.90) 0%, transparent 100%)',
                  }}
                >
                  <p className="font-headline text-lg text-white leading-snug font-bold">
                    "Every question deserves an honest answer."
                  </p>
                  <p className="font-link text-xs text-[#D62B31] mt-1 tracking-wide">
                    — Maricel Escobido, Financial Advisor
                  </p>
                </div>
              </div>

              {/* Quick CTA under the image */}
              <a
                href="https://cal.com/maricelescobido/free-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 bg-[#D62B31] hover:bg-[#B91F2D] rounded-2xl px-6 py-5 transition-all duration-200 hover:shadow-xl hover:shadow-[#D62B31]/30"
              >
                <div>
                  <p className="font-link text-sm font-bold text-white tracking-wide">Still have questions?</p>
                  <p className="font-body text-xs text-red-200 mt-0.5">Book a free consultation — we'll answer everything.</p>
                </div>
                <ChevronDown className="w-5 h-5 text-white -rotate-90 group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
