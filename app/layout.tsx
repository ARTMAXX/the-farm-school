// The Farm School — root layout: Nature Distilled editorial system.
import type { Metadata, Viewport } from 'next';
import { Providers } from './providers';
import { SiteNav } from '@/components/layout/SiteNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';
import { SITE } from '@/lib/content';
import './tokens.css';
import './globals.css';
import './base.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://thefarmschool.in'),
  title: {
    default: `${SITE.name} | Experiential Learning on a Farm Campus near Dehradun`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.metaDescription,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://thefarmschool.in',
    siteName: SITE.name,
    title: `${SITE.name} | Experiential Learning on a Farm Campus near Dehradun`,
    description: SITE.metaDescription,
    images: [{ url: '/assets/og-image.jpg', width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Experiential Learning on a Farm Campus near Dehradun`,
    description: SITE.metaDescription,
    images: ['/assets/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#f7f5ee',
  width: 'device-width',
  initialScale: 1,
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: SITE.name,
  description: SITE.metaDescription,
  url: 'https://thefarmschool.in',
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
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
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
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  function killBadge(root) {
    if (!root || !root.querySelectorAll) return;
    // Netlify injects the badge as an element/iframe containing "Powered by Netlify"
    var nodes = root.querySelectorAll('iframe, a, div, span, section');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      try {
        if (
          (el.tagName === 'IFRAME' && (el.src || '').indexOf('netlify') !== -1) ||
          (el.textContent || '').trim() === 'Powered by Netlify'
        ) {
          el.parentNode && el.parentNode.removeChild(el);
        }
      } catch (e) {}
    }
  }
  function start() {
    killBadge(document);
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        for (var j = 0; j < muts[i].addedNodes.length; j++) {
          killBadge(muts[i].addedNodes[j]);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
`,
          }}
        />
      </body>
    </html>
  );
}
