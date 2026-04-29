import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions | Maricel Financial Solutions',
  description: 'Terms and conditions governing the use of the Maricel Financial Solutions website and financial advisory services.',
}

export default function Terms() {
  return (
    <>
      <Navbar />
      <main className="bg-white min-h-screen pt-28 pb-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">

          <div className="mb-12">
            <p className="font-link text-xs font-bold text-[#D62B31] tracking-[0.2em] uppercase mb-3">Legal</p>
            <h1 className="font-headline text-4xl lg:text-5xl text-[#111111] font-bold leading-tight mb-4">
              Terms &amp; Conditions
            </h1>
            <p className="font-body text-sm text-[#6b7280]">
              Last updated: April 28, 2026
            </p>
          </div>

          <div className="font-body text-[#2D2D2D] text-base leading-relaxed space-y-10">

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the website of <strong>FA Maricel Escobido</strong> (operating as <strong>Maricel Financial Solutions</strong>), you agree to be bound by these Terms and Conditions. If you do not agree to any part of these terms, please discontinue use of this website.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">2. Nature of Services</h2>
              <p>
                Maricel Escobido is a licensed Financial Advisor and Unit Manager under <strong>AIA Philippines</strong>, regulated by the Insurance Commission of the Philippines. Services offered include:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li>Life and health insurance planning</li>
                <li>Investment-linked insurance products</li>
                <li>Retirement and education fund planning</li>
                <li>Financial needs analysis and advisory</li>
              </ul>
              <p className="mt-3">
                All advisory services are subject to applicable Philippine insurance laws, AIA Philippines product availability, and the specific terms of any policy or plan entered into.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">3. No Guarantee of Results</h2>
              <p>
                Financial planning involves inherent risks. Information provided on this website and during consultations is for general informational and educational purposes only. <strong>Nothing on this website constitutes a guarantee of investment returns, insurance coverage, or specific financial outcomes.</strong>
              </p>
              <p className="mt-3">
                Past performance of any financial product or strategy is not indicative of future results. All recommendations are subject to individual circumstances, product terms, and market conditions.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">4. Website Use</h2>
              <p>You agree to use this website only for lawful purposes and in a manner that does not:</p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li>Infringe on the rights of others</li>
                <li>Transmit spam, malware, or harmful content</li>
                <li>Attempt to gain unauthorized access to any part of our systems</li>
                <li>Misrepresent your identity or affiliation</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">5. Intellectual Property</h2>
              <p>
                All content on this website — including text, graphics, logos, images, and design — is the property of Maricel Financial Solutions or its licensors and is protected under applicable Philippine and international intellectual property laws. You may not reproduce, distribute, or create derivative works without prior written consent.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">6. Third-Party Links</h2>
              <p>
                This website may contain links to third-party websites (including AIA Philippines, Cal.com, and other platforms). We are not responsible for the content, privacy practices, or accuracy of any third-party site. Accessing those links is at your own risk.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">7. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by Philippine law, Maricel Financial Solutions shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website or reliance on any information provided herein. This includes but is not limited to loss of income, data, or business opportunity.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">8. Contact Form &amp; Transactional Emails</h2>
              <p>
                By submitting the contact form on this website, you agree that:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-[#6b7280]">
                <li>Your submitted information (name, email, phone, service interest, and message) will be processed by <strong>Resend</strong> to deliver a notification to our team and a confirmation email to your provided email address.</li>
                <li>The confirmation email is a transactional message sent solely in response to your inquiry — it is not a marketing subscription.</li>
                <li>We will not use your email address for unsolicited marketing communications without your explicit consent.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">9. Privacy</h2>
              <p>
                Your use of this website is also governed by our{' '}
                <a href="/privacy-policy" className="text-[#D62B31] hover:underline">Privacy Policy</a>, which is incorporated into these Terms by reference.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">10. Governing Law</h2>
              <p>
                These Terms and Conditions are governed by and construed in accordance with the laws of the <strong>Republic of the Philippines</strong>. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts of Bulacan, Philippines.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">11. Changes to These Terms</h2>
              <p>
                We reserve the right to update these Terms at any time. Changes will be posted on this page with a revised "Last updated" date. Continued use of the website after changes constitutes your acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="font-headline text-xl font-bold text-[#111111] mb-3">12. Contact</h2>
              <p>For questions regarding these Terms, contact us at:</p>
              <div className="mt-3 p-5 rounded-xl bg-[#f9f9f9] border border-[#E9E9E9]">
                <p className="font-semibold text-[#111111]">FA Maricel Escobido</p>
                <p className="text-[#6b7280] text-sm mt-1">Heritage Homes, Marilao, Philippines 3019</p>
                <p className="text-sm mt-1"><a href="mailto:maricel-l.escobido@aia.com.ph" className="text-[#D62B31] hover:underline">maricel-l.escobido@aia.com.ph</a></p>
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
