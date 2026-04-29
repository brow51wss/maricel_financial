import type { Metadata } from 'next'
import { Montserrat, Open_Sans } from 'next/font/google'
import Script from 'next/script'
import CookieConsent from '@/components/cookie-consent'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-serif',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-sans',
})

const siteUrl = 'https://www.maricelfinancial.com'

export const metadata: Metadata = {
  title: 'Maricel Financial Solutions | Personalized Financial Planning & Insurance',
  description:
    'Helping Filipino families secure their future through smart insurance and financial planning. AIA Philippines Unit Manager | Licensed Financial Advisor | Protection | Investment | Health Coverage.',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Maricel Financial Solutions | Personalized Financial Planning & Insurance',
    description:
      'Helping Filipino families secure their future through smart insurance and financial planning. AIA Philippines Unit Manager | Licensed Financial Advisor | Protection | Investment | Health Coverage.',
    siteName: 'Maricel Financial Solutions',
    images: [{ url: `${siteUrl}/og-image.png`, width: 1024, height: 537, alt: 'FA Maricel Escobido — AIA Philippines Unit Manager' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maricel Financial Solutions | Personalized Financial Planning & Insurance',
    description:
      'Helping Filipino families secure their future through smart insurance and financial planning. AIA Philippines Unit Manager | Licensed Financial Advisor | Protection | Investment | Health Coverage.',
    images: [`${siteUrl}/og-image.png`],
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: 'Maricel Financial Solutions',
  description:
    'Personalized financial planning, life and health insurance solutions, investment guidance, retirement planning, education funds, and customized financial protection packages.',
  url: siteUrl,
  telephone: '+639088740218',
  email: 'advisory@maricelfinancial.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Heritage Homes',
    addressLocality: 'Marilao',
    addressCountry: 'PH',
    postalCode: '3019',
  },
  founder: {
    '@type': 'Person',
    name: 'Maricel Escobido',
    jobTitle: 'AIA Philippines Unit Manager, Licensed Financial Advisor',
  },
  areaServed: 'Philippines',
  serviceType: [
    'Financial Planning',
    'Life Insurance',
    'Health Insurance',
    'Investment Guidance',
    'Retirement Planning',
    'Education Funds',
  ],
  priceRange: '$$',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en" className={`${montserrat.variable} ${openSans.variable} bg-[#111111]`}>
      <head>
        <title>Maricel Financial Solutions | Personalized Financial Planning & Insurance</title>
        <meta
          name="description"
          content="Maricel Financial Solutions helps individuals and families in the Philippines build, protect, and grow their wealth through personalized financial planning, life insurance, investments, and retirement strategies."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#111111" />
        <link rel="canonical" href={siteUrl} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content="Maricel Financial Solutions | Personalized Financial Planning & Insurance" />
        <meta property="og:description" content="Helping Filipino families secure their future through smart insurance and financial planning. AIA Philippines Unit Manager | Licensed Financial Advisor | Protection | Investment | Health Coverage." />
        <meta property="og:image" content={`${siteUrl}/og-image.png`} />
        <meta property="og:image:width" content="1024" />
        <meta property="og:image:height" content="537" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Maricel Financial Solutions | Personalized Financial Planning & Insurance" />
        <meta name="twitter:description" content="Helping Filipino families secure their future through smart insurance and financial planning. AIA Philippines Unit Manager | Licensed Financial Advisor | Protection | Investment | Health Coverage." />
        <meta name="twitter:image" content={`${siteUrl}/og-image.png`} />
        <script
          id="json-ld-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "witkropetl");
          `}
        </Script>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RQSSKYG1PW"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RQSSKYG1PW');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <CookieConsent />
      </body>
    </html>
  )
}
