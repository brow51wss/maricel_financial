import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy | Maricel Financial Solutions',
  description: 'Learn how Maricel Financial Solutions uses cookies and similar technologies on our website.',
}

export default function Cookies() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen pt-28 pb-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">

          <div className="mb-12">
            <p className="font-link text-xs font-bold text-[#D62B31] tracking-[0.2em] uppercase mb-3">Legal</p>
            <h1 className="font-headline text-4xl lg:text-5xl text-[#111111] font-bold leading-tight mb-4">
              Cookie Policy
            </h1>
            <p className="font-body text-sm text-[#6b7280]">
              Last updated: April 28, 2026
            </p>
          </div>

          <div className="font-body text-[#2D2D2D] text-base leading-relaxed space-y-10">

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">1. What Are Cookies?</h2>
              <p>
                Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences, understand how you interact with content, and improve your overall experience. Cookies do not contain personally identifiable information on their own.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">2. How We Use Cookies</h2>
              <p>
                The Maricel Financial Solutions website uses cookies to analyze website usage, improve performance, and better understand how visitors interact with our content. We do not use cookies to serve advertisements or sell data to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">3. Types of Cookies We Use</h2>

              <div className="mt-4 space-y-5">
                <div className="p-5 rounded-xl border border-[#E9E9E9] bg-[#fafafa]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-link text-[10px] font-bold text-[#D62B31] tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#D62B31]/10">Essential</span>
                    <p className="font-headline font-bold text-[#111111]">Strictly Necessary Cookies</p>
                  </div>
                  <p className="text-[#6b7280] text-sm">Required for the website to function. These cannot be disabled. They include session management and security tokens.</p>
                </div>

                <div className="p-5 rounded-xl border border-[#E9E9E9] bg-[#fafafa]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-link text-[10px] font-bold text-[#6b7280] tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#E9E9E9]">Analytics</span>
                    <p className="font-headline font-bold text-[#111111]">Google Analytics (GA4)</p>
                  </div>
                  <p className="text-[#6b7280] text-sm mb-2">We use Google Analytics to understand how visitors interact with our website — pages visited, time on site, traffic sources, and device type. Data is aggregated and anonymized.</p>
                  <p className="text-xs text-[#9ca3af]">Provider: Google LLC · Cookies: _ga, _ga_*, _gid · Retention: up to 26 months</p>
                </div>

                <div className="p-5 rounded-xl border border-[#E9E9E9] bg-[#fafafa]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-link text-[10px] font-bold text-[#6b7280] tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#E9E9E9]">Analytics</span>
                    <p className="font-headline font-bold text-[#111111]">Microsoft Clarity</p>
                  </div>
                  <p className="text-[#6b7280] text-sm mb-2">Microsoft Clarity records anonymized session replays and heatmaps to help us understand user behavior and improve website usability. No personally identifiable information is captured.</p>
                  <p className="text-xs text-[#9ca3af]">Provider: Microsoft Corporation · Cookies: _clck, _clsk, MUID · Retention: up to 12 months</p>
                </div>

                <div className="p-5 rounded-xl border border-[#E9E9E9] bg-[#fafafa]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-link text-[10px] font-bold text-[#6b7280] tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#E9E9E9]">Functional</span>
                    <p className="font-headline font-bold text-[#111111]">Scheduling & Forms</p>
                  </div>
                  <p className="text-[#6b7280] text-sm">When you book a consultation via Cal.com, it may set functional cookies to manage your booking session. Our contact form uses <strong>Resend</strong> for email delivery — Resend operates entirely server-side and does not set any cookies in your browser.</p>
                  <p className="text-xs text-[#9ca3af] mt-2">Provider: Cal.com (scheduling) · Resend (backend email — no cookies)</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">4. Managing Cookies</h2>
              <p>You can control or delete cookies through your browser settings. Here's how to manage cookies in common browsers:</p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#D62B31] hover:underline">Google Chrome</a></li>
                <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className="text-[#D62B31] hover:underline">Mozilla Firefox</a></li>
                <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#D62B31] hover:underline">Safari</a></li>
                <li><a href="https://support.microsoft.com/en-us/windows/manage-cookies-in-microsoft-edge-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-[#D62B31] hover:underline">Microsoft Edge</a></li>
              </ul>
              <p className="mt-3 text-[#6b7280]">
                Please note that disabling certain cookies may affect the functionality of this website.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">5. Opt-Out of Analytics</h2>
              <p>You can opt out of Google Analytics tracking by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[#D62B31] hover:underline">Google Analytics Opt-out Browser Add-on</a>.</p>
              <p className="mt-3">To opt out of Microsoft Clarity, visit <a href="https://privacy.microsoft.com" target="_blank" rel="noopener noreferrer" className="text-[#D62B31] hover:underline">Microsoft's Privacy Dashboard</a>.</p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">6. Updates to This Policy</h2>
              <p>
                We may update this Cookie Policy as our use of technologies changes. The updated version will be posted here with a revised date. Continued use of our website constitutes acceptance of any changes.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">7. Contact</h2>
              <p>For questions about our cookie practices:</p>
              <div className="mt-3 p-5 rounded-xl bg-[#f9f9f9] border border-[#E9E9E9]">
                <p className="font-semibold text-[#111111]">FA Maricel Escobido</p>
                <p className="text-[#6b7280] text-sm mt-1">Heritage Homes, Marilao, Philippines 3019</p>
                <p className="text-sm mt-1"><a href="mailto:advisory@maricelfinancial.com" className="text-[#D62B31] hover:underline">advisory@maricelfinancial.com</a></p>
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
