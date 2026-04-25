import type { Metadata } from 'next'
import { DM_Serif_Display, Source_Sans_3, Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-serif',
})

const sourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
})

const siteUrl = 'https://maricelfinancialsolutions.com'

export const metadata: Metadata = {
  title: 'Maricel Financial Solutions | Personalized Financial Planning & Insurance',
  description:
    'Maricel Financial Solutions helps individuals and families in the Philippines build, protect, and grow their wealth through personalized financial planning, life insurance, investments, and retirement strategies.',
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
      'Helping individuals and families build, protect, and grow their wealth through personalized financial planning, life insurance, investments, and retirement strategies.',
    siteName: 'Maricel Financial Solutions',
    images: [{ url: 'https://placehold.co/1200x630/1e293b/60a5fa?text=Maricel+Financial+Solutions', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maricel Financial Solutions | Personalized Financial Planning & Insurance',
    description:
      'Helping individuals and families build, protect, and grow their wealth through personalized financial planning, life insurance, investments, and retirement strategies.',
    images: ['https://placehold.co/1200x630/1e293b/60a5fa?text=Maricel+Financial+Solutions'],
  },
    generator: 'v0.app'
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: 'Maricel Financial Solutions',
  description:
    'Personalized financial planning, life and health insurance solutions, investment guidance, retirement planning, education funds, and customized financial protection packages.',
  url: siteUrl,
  telephone: '+18083846083',
  email: 'brow5187+maricelfinancial@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'US',
  },
  founder: {
    '@type': 'Person',
    name: 'Marlon Sarmiento',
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
    <html lang="en" className={`${dmSerifDisplay.variable} ${sourceSans3.variable} ${inter.variable} bg-brand-dark`}>
      <head>
        <title>Maricel Financial Solutions | Personalized Financial Planning & Insurance</title>
        <meta
          name="description"
          content="Maricel Financial Solutions helps individuals and families in the Philippines build, protect, and grow their wealth through personalized financial planning, life insurance, investments, and retirement strategies."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#1e293b" />
        <link rel="canonical" href={siteUrl} />
        <link
          rel="icon"
          href="https://fwndqprdqitzrprauvqy.supabase.co/storage/v1/object/public/brand-uploads/uploads/favicon/varakit-favicon.png"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content="Maricel Financial Solutions | Personalized Financial Planning & Insurance" />
        <meta
          property="og:description"
          content="Helping individuals and families build, protect, and grow their wealth through personalized financial planning, life insurance, investments, and retirement strategies."
        />
        <meta
          property="og:image"
          content="https://placehold.co/1200x630/1e293b/60a5fa?text=Maricel+Financial+Solutions"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Maricel Financial Solutions | Personalized Financial Planning & Insurance" />
        <meta
          name="twitter:description"
          content="Helping individuals and families build, protect, and grow their wealth through personalized financial planning, life insurance, investments, and retirement strategies."
        />
        <meta
          name="twitter:image"
          content="https://placehold.co/1200x630/1e293b/60a5fa?text=Maricel+Financial+Solutions"
        />
        <Script
          id="json-ld-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
