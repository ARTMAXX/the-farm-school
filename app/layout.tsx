// The Farm School root layout and shared design system.
import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Sans } from 'next/font/google';
import { Providers } from './providers';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { SITE } from '@/lib/content';
import './tokens.css';
import './globals.css';
import './base.css';
import './field-pages.css';
import './field-pages-mobile.css';

const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
});

const bodyFont = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument',
});

const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-ibm-plex-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://thefarmschool.co.in'),
  title: {
    default: `${SITE.name} | Experiential Learning on a Farm Campus near Dehradun`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.metaDescription,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://thefarmschool.co.in',
    siteName: SITE.name,
    title: `${SITE.name} | Experiential Learning on a Farm Campus near Dehradun`,
    description: SITE.metaDescription,
    images: [{ url: '/assets/og-image.jpg?v=2', width: 1600, height: 900, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Experiential Learning on a Farm Campus near Dehradun`,
    description: SITE.metaDescription,
    images: ['/assets/og-image.jpg?v=2'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#e9eae0',
  width: 'device-width',
  initialScale: 1,
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: SITE.name,
  description: SITE.metaDescription,
  url: 'https://thefarmschool.co.in',
  email: SITE.email,
  telephone: SITE.phoneDisplayAlt,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.line1,
    addressLocality: 'Biharigarh',
    addressRegion: 'Uttarakhand',
    addressCountry: 'IN',
  },
  areaServed: 'Dehradun',
  sameAs: [SITE.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-screen bg-paper text-ink-2 font-body antialiased">
        <Providers>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <SiteNav />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
