import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Maricel Financial Solutions',
  description: 'How Maricel Financial Solutions collects, uses, and protects your personal information in compliance with the Philippine Data Privacy Act (RA 10173).',
}

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen pt-28 pb-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">

          <div className="mb-12">
            <p className="font-link text-xs font-bold text-[#D62B31] tracking-[0.2em] uppercase mb-3">Legal</p>
            <h1 className="font-headline text-4xl lg:text-5xl text-[#111111] font-bold leading-tight mb-4">
              Privacy Policy
            </h1>
            <p className="font-body text-sm text-[#6b7280]">
              Last updated: April 28, 2026
            </p>
          </div>

          <div className="font-body text-[#2D2D2D] text-base leading-relaxed space-y-10">

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">1. Who We Are</h2>
              <p>
                This Privacy Policy applies to <strong>FA Maricel Escobido</strong>, AIA Philippines Unit Manager and Licensed Financial Advisor, operating under the trade name <strong>Maricel Financial Solutions</strong>, located at Heritage Homes, Marilao, Bulacan, Philippines 3019.
              </p>
              <p className="mt-3">
                We are committed to protecting your personal data in accordance with the <strong>Philippine Data Privacy Act of 2012 (Republic Act 10173)</strong> and its Implementing Rules and Regulations.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">2. Information We Collect</h2>
              <p>When you use our website or contact us, we may collect the following personal information:</p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Service interest (e.g., life insurance, investment, retirement planning)</li>
                <li>Message content submitted through our contact form</li>
                <li>Browser type, IP address, and device information (collected automatically via analytics tools)</li>
              </ul>
              <p className="mt-3">
                When you submit our contact form, your name, email address, and form details are processed by <strong>Resend</strong> (our email delivery provider) to send: (1) a notification to our team, and (2) a confirmation email to the address you provided. By submitting the form, you consent to receiving this transactional confirmation email.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">3. How We Use Your Information</h2>
              <p>Your personal data is used solely for the following purposes:</p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li>To respond to your inquiries and consultation requests</li>
                <li>To send you a transactional confirmation email upon form submission</li>
                <li>To provide personalized financial planning services</li>
                <li>To send relevant information about our services (only with your consent)</li>
                <li>To improve the performance and content of our website</li>
                <li>To comply with legal and regulatory obligations under AIA Philippines and the Insurance Commission of the Philippines</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">4. Legal Basis for Processing</h2>
              <p>
                We process your personal data on the following legal bases under RA 10173:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li><strong>Consent</strong> — when you voluntarily submit a contact form or book a consultation</li>
                <li><strong>Legitimate interest</strong> — to provide and improve our financial advisory services</li>
                <li><strong>Legal obligation</strong> — to comply with applicable Philippine laws and AIA Philippines' compliance requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">5. Data Sharing</h2>
              <p>
                We do not sell, rent, or trade your personal information. Your data may be shared only with:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li><strong>AIA Philippines</strong> — as required for policy processing and regulatory compliance</li>
                <li><strong>Resend</strong> (resend.com) — our transactional email provider, used to deliver form confirmation emails and team notifications. Your name, email, and form content are passed to Resend solely for this purpose.</li>
                <li><strong>Cal.com</strong> — scheduling platform used to manage consultation bookings</li>
                <li><strong>Google Analytics &amp; Microsoft Clarity</strong> — website analytics tools that collect anonymized usage data</li>
              </ul>
              <p className="mt-3">All third-party providers are bound by confidentiality and data protection obligations.</p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">6. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, or as required by law. Contact form submissions are typically retained for a period of three (3) years unless you request earlier deletion.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">7. Cookies & Analytics</h2>
              <p>
                Our website uses cookies and similar tracking technologies to analyze website traffic and improve user experience. We use Google Analytics and Microsoft Clarity. For full details, please read our{' '}
                <a href="/cookies" className="text-[#D62B31] hover:underline">Cookie Policy</a>.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">8. Your Rights</h2>
              <p>Under RA 10173, you have the right to:</p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li><strong>Access</strong> — request a copy of the personal data we hold about you</li>
                <li><strong>Correction</strong> — request correction of inaccurate or incomplete data</li>
                <li><strong>Erasure</strong> — request deletion of your personal data, subject to legal limitations</li>
                <li><strong>Objection</strong> — object to the processing of your data for specific purposes</li>
                <li><strong>Data portability</strong> — receive your data in a structured, commonly used format</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, contact us at <a href="mailto:advisory@maricelfinancial.com" className="text-[#D62B31] hover:underline">advisory@maricelfinancial.com</a>.</p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">9. Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, disclosure, alteration, or destruction. All data transmissions on this website are encrypted via HTTPS.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised "Last updated" date. Continued use of our website after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">11. Contact Us</h2>
              <p>If you have questions or concerns about this Privacy Policy, please contact:</p>
              <div className="mt-3 p-5 rounded-xl bg-[#f9f9f9] border border-[#E9E9E9]">
                <p className="font-semibold text-[#111111]">FA Maricel Escobido</p>
                <p className="text-[#6b7280] text-sm mt-1">Heritage Homes, Marilao, Philippines 3019</p>
                <p className="text-sm mt-1"><a href="mailto:advisory@maricelfinancial.com" className="text-[#D62B31] hover:underline">advisory@maricelfinancial.com</a></p>
                <p className="text-sm mt-1"><a href="tel:+639088740218" className="text-[#D62B31] hover:underline">0908 874 0218</a></p>
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
