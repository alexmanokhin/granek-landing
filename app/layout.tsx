import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Granek Sales Partners | Elite B2B Outbound for C-Level Clients',
  description: 'We help founders and sales teams close 6-, 7- and 8-figure B2B deals through precise, high-intent outreach to C-level clients in fintech, crypto and enterprise.',
  keywords: ['B2B outbound sales', 'C-level outreach', 'fintech sales agency', 'crypto B2B sales', 'enterprise sales outsourcing', 'OSINT sales research', 'qualified meetings'],
  authors: [{ name: 'Granek Sales Partners' }],
  openGraph: {
    title: 'Granek Sales Partners | Elite B2B Outbound',
    description: 'Open doors to C-level clients in fintech, crypto and enterprise through precise, high-intent outreach.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Granek Sales Partners',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Granek Sales Partners | Elite B2B Outbound',
    description: 'Open doors to C-level clients in fintech, crypto and enterprise.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Granek Sales Partners',
              description: 'Elite B2B outbound sales agency for fintech, crypto, and enterprise clients.',
              url: 'https://granek.xyz',
              logo: 'https://granek.xyz/logo.png',
              sameAs: [],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                availableLanguage: ['English'],
              },
              areaServed: 'Worldwide',
              serviceType: ['B2B Sales', 'Lead Generation', 'Outbound Sales', 'Meeting Booking'],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: 'B2B Outbound Sales',
              provider: {
                '@type': 'Organization',
                name: 'Granek Sales Partners',
              },
              description: 'OSINT-driven B2B outbound sales targeting C-level executives in fintech, crypto, and enterprise.',
              areaServed: 'Worldwide',
              serviceType: 'Sales Outsourcing',
            }),
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
