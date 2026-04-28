'use client'

import { useState } from 'react'
import { Send, Phone, Mail, MapPin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '0908 874 0218',
    href: 'tel:+639088740218',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'maricel-l.escobido@aia.com.ph',
    href: 'mailto:maricel-l.escobido@aia.com.ph',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Heritage Homes, Marilao, Philippines 3019',
    href: 'https://maps.app.goo.gl/KSrhCxwuvMFbE7518',
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('https://varakit.com/api/email/contact-forms', {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminEmail: 'maricel-l.escobido@aia.com.ph',
          formData: form,
          userId: 'c79328c9-fb6b-4b45-bc2f-7adbed8c8a70',
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', service: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputBase =
    'w-full font-body text-sm text-[#2D2D2D] bg-[#E9E9E9] border border-[#E9E9E9] rounded-xl px-4 py-3 placeholder:text-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#D62B31]/40 focus:border-[#D62B31] transition-all duration-200'

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #111111 0%, #2D2D2D 100%)' }}
      aria-labelledby="contact-heading"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 80% 50%, rgba(185,31,45,0.08) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <div className="flex flex-col gap-8">
          <div>
            <p className="font-link text-xs font-semibold text-[#D62B31] tracking-widest uppercase mb-3">
              Get In Touch
            </p>
            <h2
              id="contact-heading"
              className="font-headline text-4xl lg:text-5xl text-white leading-tight text-pretty font-bold"
            >
              Your Financial Future Starts with One Conversation
            </h2>
            <p className="font-body text-slate-300 text-base leading-relaxed mt-5 max-w-md">
              Book a free, no-obligation consultation. We will listen to your goals and show you a clear path forward — no jargon, no pressure.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#D62B31]/15 border border-[#D62B31]/25 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#D62B31]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-link text-xs text-slate-400 tracking-wide">{label}</p>
                  {href ? (
                    <a href={href} className="font-body text-sm text-slate-200 hover:text-[#D62B31] transition-colors duration-200">
                      {value}
                    </a>
                  ) : (
                    <p className="font-body text-sm text-slate-200">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div
            className="rounded-2xl p-6"
            style={{ background: 'rgba(214,43,49,0.08)', border: '1px solid rgba(214,43,49,0.2)' }}
          >
            <p className="font-headline text-xl text-white mb-2 font-bold">Ready to start?</p>
            <p className="font-body text-sm text-slate-300 leading-relaxed">
              The best time to plan your financial future was yesterday. The second best time is today. Fill in the form and we will reach out within 24 hours.
            </p>
          </div>
        </div>

        <div
          className="rounded-3xl p-8 lg:p-10"
          style={{ background: 'rgba(255,255,255,0.97)', border: '1px solid rgba(214,43,49,0.15)' }}
        >
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center text-center gap-4 py-16">
              <div className="w-16 h-16 rounded-full bg-[#fff0f0] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#D62B31]" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-2xl text-[#111111] font-bold">Message Sent!</h3>
              <p className="font-body text-sm text-[#6b7280] max-w-xs leading-relaxed">
                Thank you for reaching out. Marlon will personally get back to you within 24 hours.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-2 font-link text-sm font-semibold text-[#D62B31] hover:text-[#111111] transition-colors duration-200"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <h3 className="font-headline text-2xl text-[#111111] mb-1 font-bold">Book a Free Consultation</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="sr-only">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className={inputBase}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="sr-only">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="service" className="sr-only">Service of Interest</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className={`${inputBase} appearance-none`}
                >
                  <option value="">Select a Service of Interest</option>
                  <option value="life-insurance">Life Insurance</option>
                  <option value="health-insurance">Health Insurance</option>
                  <option value="investment-guidance">Investment Guidance</option>
                  <option value="retirement-planning">Retirement Planning</option>
                  <option value="education-fund">Education Fund</option>
                  <option value="financial-planning">Personalized Financial Planning</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your financial goals or any questions you have..."
                  rows={4}
                  className={`${inputBase} resize-none`}
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3" role="alert">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  <p className="font-body text-sm">Something went wrong. Please try again or contact us directly.</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full font-link text-sm font-extrabold uppercase bg-[#D62B31] hover:bg-[#B91F2D] text-white py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#D62B31]/25 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed tracking-wide"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Book My Free Consultation
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="font-body text-xs text-[#6b7280] text-center leading-relaxed">
                By submitting this form, you agree to be contacted by our team. We respect your privacy and will never share your information.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
